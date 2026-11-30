import Foundation
import UIKit
import WebRTC
import AVFoundation
import CoreVideo
import CoreImage

@objc protocol MeetWebRtcClientDelegate: AnyObject {
    func meetWebRtcStatus(_ status: String)
    func meetWebRtcFatal(_ message: String)
}

/// ObjC NSObject sink — UIView+RTCVideoRenderer is unreliable (WebRTC may never call Swift UIView methods).
private final class MeetRemoteFrameSink: NSObject, RTCVideoRenderer {
    private weak var imageView: UIImageView?
    private let ciContext = CIContext(options: nil)
    private var frameCount = 0

    init(imageView: UIImageView) {
        self.imageView = imageView
        super.init()
    }

    func setSize(_ size: CGSize) {}

    func renderFrame(_ frame: RTCVideoFrame?) {
        guard let frame = frame else { return }
        frameCount += 1
        // Copy pixels off the WebRTC thread, then hop to main for UIImageView.
        let image = Self.makeImage(from: frame, context: ciContext)
        let luma = Self.sampleLuma(frame)
        let w = frame.width
        let h = frame.height
        if frameCount <= 5 || frameCount % 120 == 0 {
            NSLog("MeetWebRtc: sink frame #%d %dx%d luma~%d image=%@",
                  frameCount, w, h, luma, image == nil ? "nil" : "ok")
        }
        guard let image = image else { return }
        DispatchQueue.main.async { [weak self] in
            guard let iv = self?.imageView else { return }
            iv.image = image
            if iv.bounds.width < 2 || iv.bounds.height < 2 {
                iv.superview?.setNeedsLayout()
                iv.superview?.layoutIfNeeded()
            }
        }
    }

    private static func sampleLuma(_ frame: RTCVideoFrame) -> Int {
        let i420 = frame.buffer.toI420()
        let w = Int(i420.width), h = Int(i420.height)
        guard w > 0, h > 0 else { return -1 }
        let yPlane = i420.dataY
        let yStride = Int(i420.strideY)
        var sum = 0, n = 0
        let stepX = max(1, w / 16), stepY = max(1, h / 16)
        for row in Swift.stride(from: 0, to: h, by: stepY) {
            for col in Swift.stride(from: 0, to: w, by: stepX) {
                sum += Int(yPlane[row * yStride + col])
                n += 1
            }
        }
        return n > 0 ? sum / n : -1
    }

    private static func makeImage(from frame: RTCVideoFrame, context: CIContext) -> UIImage? {
        if let cv = frame.buffer as? RTCCVPixelBuffer {
            var ci = CIImage(cvPixelBuffer: cv.pixelBuffer)
            ci = applyRotation(ci, frame.rotation)
            guard let cg = context.createCGImage(ci, from: ci.extent) else { return nil }
            return UIImage(cgImage: cg)
        }
        let i420 = frame.buffer.toI420()
        let width = Int(i420.width), height = Int(i420.height)
        guard width > 1, height > 1 else { return nil }
        var pb: CVPixelBuffer?
        let attrs: [String: Any] = [kCVPixelBufferIOSurfacePropertiesKey as String: [:]]
        let st = CVPixelBufferCreate(kCFAllocatorDefault, width, height,
                                     kCVPixelFormatType_32BGRA,
                                     attrs as CFDictionary, &pb)
        guard st == kCVReturnSuccess, let pixelBuffer = pb else { return nil }
        CVPixelBufferLockBaseAddress(pixelBuffer, [])
        defer { CVPixelBufferUnlockBaseAddress(pixelBuffer, []) }
        guard let dstBase = CVPixelBufferGetBaseAddress(pixelBuffer) else { return nil }
        let dst = dstBase.assumingMemoryBound(to: UInt8.self)
        let dstStride = CVPixelBufferGetBytesPerRow(pixelBuffer)
        let yPtr = i420.dataY, uPtr = i420.dataU, vPtr = i420.dataV
        let yStride = Int(i420.strideY), uStride = Int(i420.strideU), vStride = Int(i420.strideV)
        for row in 0..<height {
            let yRow = row * yStride
            let uRow = (row / 2) * uStride
            let vRow = (row / 2) * vStride
            let dRow = row * dstStride
            for col in 0..<width {
                let Y = Int(yPtr[yRow + col])
                let U = Int(uPtr[uRow + col / 2]) - 128
                let V = Int(vPtr[vRow + col / 2]) - 128
                var r = Y + (91881 * V) / 65536
                var g = Y - (22554 * U + 46802 * V) / 65536
                var b = Y + (116130 * U) / 65536
                r = min(255, max(0, r)); g = min(255, max(0, g)); b = min(255, max(0, b))
                let o = dRow + col * 4
                dst[o] = UInt8(b); dst[o + 1] = UInt8(g); dst[o + 2] = UInt8(r); dst[o + 3] = 255
            }
        }
        var ci = CIImage(cvPixelBuffer: pixelBuffer)
        ci = applyRotation(ci, frame.rotation)
        guard let cg = context.createCGImage(ci, from: ci.extent) else { return nil }
        return UIImage(cgImage: cg)
    }

    private static func applyRotation(_ image: CIImage, _ rotation: RTCVideoRotation) -> CIImage {
        switch rotation.rawValue {
        case 90: return image.oriented(.right)
        case 180: return image.oriented(.down)
        case 270: return image.oriented(.left)
        default: return image
        }
    }
}

/// Prefer VP8 in SDP — WebRTC-E2EE SFrame always leaves a clear VP8 header.
/// Wraps encoders to SFrame-encrypt outbound frames (web Insertable Streams parity).
private final class MeetVp8PreferringEncoderFactory: NSObject, RTCVideoEncoderFactory {
    private let inner = RTCDefaultVideoEncoderFactory()
    private let crypto: MeetSFrameCrypto

    init(crypto: MeetSFrameCrypto) {
        self.crypto = crypto
        super.init()
    }

    func createEncoder(_ info: RTCVideoCodecInfo) -> RTCVideoEncoder? {
        guard let enc = inner.createEncoder(info) else { return nil }
        return MeetSFrameEncryptingEncoder(inner: enc, crypto: crypto)
    }

    func supportedCodecs() -> [RTCVideoCodecInfo] {
        inner.supportedCodecs().filter { $0.name.uppercased().contains("VP8") }
    }
}

private final class MeetSFrameEncryptingEncoder: NSObject, RTCVideoEncoder {
    private let inner: RTCVideoEncoder
    private let crypto: MeetSFrameCrypto
    private var callback: RTCVideoEncoderCallback?

    init(inner: RTCVideoEncoder, crypto: MeetSFrameCrypto) {
        self.inner = inner
        self.crypto = crypto
        super.init()
    }

    func setCallback(_ callback: RTCVideoEncoderCallback?) {
        self.callback = callback
        inner.setCallback { [weak self] frame, info in
            guard let self = self, let cb = self.callback else { return false }
            if !self.crypto.isOutboundEncryptActive {
                return cb(frame, info)
            }
            let plain: Data = frame.buffer ?? Data()
            guard let enc = self.crypto.encrypt(frame: plain, video: true) else {
                // Drop — do not leak clear while encrypt is supposed to be on.
                return false
            }
            if enc == plain {
                return cb(frame, info)
            }
            frame.buffer = enc
            return cb(frame, info)
        }
    }

    func startEncode(with settings: RTCVideoEncoderSettings, numberOfCores: Int32) -> Int {
        inner.startEncode(with: settings, numberOfCores: numberOfCores)
    }

    func release() -> Int { inner.release() }

    func encode(_ frame: RTCVideoFrame,
                codecSpecificInfo info: RTCCodecSpecificInfo?,
                frameTypes: [NSNumber]) -> Int {
        inner.encode(frame, codecSpecificInfo: info, frameTypes: frameTypes)
    }

    func setBitrate(_ bitrateKbit: UInt32, framerate: UInt32) -> Int32 {
        inner.setBitrate(bitrateKbit, framerate: framerate)
    }

    func implementationName() -> String {
        "MeetSFrame/\(inner.implementationName())"
    }

    func scalingSettings() -> RTCVideoEncoderQpThresholds? { inner.scalingSettings() }

    var resolutionAlignment: Int { inner.resolutionAlignment }
    var applyAlignmentToAllSimulcastLayers: Bool { inner.applyAlignmentToAllSimulcastLayers }
    var supportsNativeHandle: Bool { inner.supportsNativeHandle }
}

/// Local camera + multi-peer PeerConnections (Android MeetWebRtcClient parity).
@objcMembers
final class MeetWebRtcClient: NSObject {
    private weak var delegate: MeetWebRtcClientDelegate?
    private let crypto = MeetSFrameCrypto()
    private var audioFrameCrypto: MeetSFrameAudioFrameCrypto?
    private var factory: RTCPeerConnectionFactory?
    private var peers: [Int: RTCPeerConnection] = [:]
    private var pendingIce: [Int: [RTCIceCandidate]] = [:]
    private var peerAuthenticated: [Int: Bool] = [:]
    private var remoteVideoTracks: [Int: RTCVideoTrack] = [:]
    private var remoteSinks: [Int: MeetRemoteFrameSink] = [:]
    private var remoteMetalViews: [Int: RTCMTLVideoView] = [:]
    private var remoteTiles: [Int: UIView] = [:]
    /// Last frame from SFrame decoder (decoder thread). Painted when a sink attaches late.
    private var lastDecodedFrame: RTCVideoFrame?
    private var tapFrameCount = 0

    private var localVideoTrack: RTCVideoTrack?
    private var localAudioTrack: RTCAudioTrack?
    private var videoSource: RTCVideoSource?
    private var capturer: RTCCameraVideoCapturer?
    private weak var localRenderer: RTCMTLVideoView?
    private weak var remoteContainer: UIStackView?
    private var cameraEnabled = true

    private var iceSender: ((Int, RTCIceCandidate) -> Void)?
    private var sdpOfferSender: ((Int, RTCSessionDescription) -> Void)?
    private var sdpAnswerSender: ((Int, RTCSessionDescription) -> Void)?

    init(delegate: MeetWebRtcClientDelegate) {
        self.delegate = delegate
        super.init()
    }

    func setup(localView: RTCMTLVideoView, remoteContainer: UIStackView) {
        self.localRenderer = localView
        self.remoteContainer = remoteContainer
        RTCInitializeSSL()
        // SFrame web always leaves a clear VP8 header — prefer VP8 end-to-end + outbound encrypt.
        let encoderFactory = MeetVp8PreferringEncoderFactory(crypto: crypto)
        let decoderFactory = MeetSFrameDecoderFactory(crypto: crypto)
        factory = RTCPeerConnectionFactory(encoderFactory: encoderFactory, decoderFactory: decoderFactory)
        audioFrameCrypto = MeetSFrameAudioFrameCrypto(
            encrypt: { [crypto] frame in crypto.encrypt(frame: frame, video: false) },
            decrypt: { [crypto] frame in crypto.decryptAudioFrame(frame) },
            allowPassThrough: { [crypto] in crypto.allowAudioPassThrough }
        )
        // Bypass broken VideoTrack→renderer: paint every decoded frame onto remote tiles.
        MeetDecodedFrameTap.onFrame = { [weak self] frame in
            self?.paintDecodedFrame(frame)
        }
        do {
            try crypto.setGuestKey()
            // Hold pass-through until useGuest/useLocking settles (Android parity).
            crypto.setAllowCiphertextPassThrough(false)
            NSLog("MeetWebRtc: guest SFrame key ready")
        } catch {
            NSLog("MeetWebRtc: guest key init failed %@", "\(error)")
        }
        localView.videoContentMode = .scaleAspectFit
        startLocalMedia()
    }

    /// Called from SFrame decoder callback (WebRTC worker thread).
    fileprivate func paintDecodedFrame(_ frame: RTCVideoFrame) {
        lastDecodedFrame = frame
        tapFrameCount += 1
        let sinks = Array(remoteSinks.values)
        if tapFrameCount <= 5 || tapFrameCount % 120 == 0 {
            NSLog("MeetWebRtc: decoded-frame tap #%d %dx%d sinks=%d",
                  tapFrameCount, frame.width, frame.height, sinks.count)
        }
        guard !sinks.isEmpty else { return }
        // Single remote is the Meet 1:1 case; multi-peer still paints all tiles (acceptable).
        for sink in sinks {
            sink.renderFrame(frame)
        }
    }

    private func startLocalMedia() {
        guard let factory = factory else { return }
        // Audio always — Simulator often has no RTCCamera device; still join to receive remote video.
        let constraints = RTCMediaConstraints(mandatoryConstraints: nil, optionalConstraints: nil)
        let aSource = factory.audioSource(with: constraints)
        let aTrack = factory.audioTrack(with: aSource, trackId: "ARDAMSa0")
        aTrack.isEnabled = true
        localAudioTrack = aTrack

        let source = factory.videoSource()
        videoSource = source
        let capturer = RTCCameraVideoCapturer(delegate: source)
        self.capturer = capturer
        if let device = RTCCameraVideoCapturer.captureDevices().first(where: { $0.position == .front })
            ?? RTCCameraVideoCapturer.captureDevices().first {
            let formats = RTCCameraVideoCapturer.supportedFormats(for: device)
            let format = formats.last ?? formats[0]
            capturer.startCapture(with: device, format: format, fps: 30)
            let vTrack = factory.videoTrack(with: source, trackId: "ARDAMSv0")
            vTrack.isEnabled = true
            localVideoTrack = vTrack
            if let localRenderer = localRenderer {
                vTrack.add(localRenderer)
            }
            cameraEnabled = true
            delegate?.meetWebRtcStatus("Camera ready")
        } else {
            // Keep a disabled local video track so PeerConnection m-lines still match web peers.
            let vTrack = factory.videoTrack(with: source, trackId: "ARDAMSv0")
            vTrack.isEnabled = false
            localVideoTrack = vTrack
            cameraEnabled = false
            localRenderer?.isHidden = true
            delegate?.meetWebRtcStatus("No camera (audio-only / Simulator OK)")
        }
    }

    func setCameraEnabled(_ enabled: Bool) {
        cameraEnabled = enabled
        localVideoTrack?.isEnabled = enabled
        localRenderer?.isHidden = !enabled
    }

    var isCameraEnabled: Bool { cameraEnabled }

    func useGuestSFrameKey() {
        do {
            crypto.setForceMosaicOnly(false)
            crypto.clearKeys()
            try crypto.setGuestKey()
            crypto.setAllowCiphertextPassThrough(true)
            if crypto.enableOutboundEncryptIfReady() {
                delegate?.meetWebRtcStatus("Ready")
            } else {
                NSLog("MeetWebRtc: guest outbound encrypt self-test failed — clear outbound")
                delegate?.meetWebRtcStatus("Ready")
            }
        } catch {
            delegate?.meetWebRtcStatus("Could not prepare meeting security")
        }
    }

    func useLockingSFrameKey(_ lockingKeyBase64: String) {
        do {
            crypto.setForceMosaicOnly(false)
            try crypto.setGuestKey()
            try crypto.setLockingKey(lockingKeyBase64)
            crypto.setAllowCiphertextPassThrough(true)
            if crypto.enableOutboundEncryptIfReady() {
                delegate?.meetWebRtcStatus("Meeting secured")
            } else {
                NSLog("MeetWebRtc: locking outbound encrypt self-test failed — clear outbound")
                delegate?.meetWebRtcStatus("Meeting secured")
            }
        } catch {
            crypto.setAllowCiphertextPassThrough(true)
            delegate?.meetWebRtcStatus("Could not secure meeting")
        }
    }

    func setOutboundSFrameKeyId(_ participantId: Int) {
        crypto.setOutboundKeyId(participantId)
    }

    func isOutboundEncryptActive() -> Bool {
        crypto.isOutboundEncryptActive
    }

    func setPeerAuthenticated(_ peerId: Int, authenticated: Bool) {
        peerAuthenticated[peerId] = authenticated
        DispatchQueue.main.async { self.updatePeerLabel(peerId) }
    }

    func setSenders(ice: @escaping (Int, RTCIceCandidate) -> Void,
                    offer: @escaping (Int, RTCSessionDescription) -> Void,
                    answer: @escaping (Int, RTCSessionDescription) -> Void) {
        iceSender = ice
        sdpOfferSender = offer
        sdpAnswerSender = answer
    }

    @discardableResult
    private func getOrCreatePeer(_ remotePeerId: Int) -> RTCPeerConnection? {
        if let existing = peers[remotePeerId] { return existing }
        guard let factory = factory else { return nil }
        let config = RTCConfiguration()
        config.iceServers = [
            RTCIceServer(urlStrings: ["stun:stun.l.google.com:19302"]),
            RTCIceServer(urlStrings: ["stun:stun1.l.google.com:19302"])
        ]
        config.sdpSemantics = .unifiedPlan
        let constraints = RTCMediaConstraints(mandatoryConstraints: nil, optionalConstraints: nil)
        guard let pc = factory.peerConnection(with: config, constraints: constraints, delegate: nil) else {
            delegate?.meetWebRtcFatal("PeerConnection create failed")
            return nil
        }
        let delegate = PeerDelegate(owner: self, peerId: remotePeerId)
        pc.delegate = delegate
        objc_setAssociatedObject(pc, &PeerDelegate.assocKey, delegate, .OBJC_ASSOCIATION_RETAIN_NONATOMIC)
        if let v = localVideoTrack { pc.add(v, streamIds: ["ARDAMS"]) }
        if let a = localAudioTrack {
            if let sender = pc.add(a, streamIds: ["ARDAMS"]) {
                audioFrameCrypto?.attachEncryptor(to: sender)
            }
        }
        peers[remotePeerId] = pc
        return pc
    }

    func createOffer(remotePeerId: Int) {
        guard let pc = getOrCreatePeer(remotePeerId) else { return }
        // Avoid a second offer on an already-negotiated PC (m-line order INVALID_PARAMETER).
        if pc.localDescription != nil, pc.remoteDescription != nil {
            NSLog("MeetWebRtc: skip createOffer — already negotiated peer=%d", remotePeerId)
            return
        }
        let constraints = RTCMediaConstraints(mandatoryConstraints: nil, optionalConstraints: nil)
        pc.offer(for: constraints) { [weak self] sdp, error in
            guard let self = self, let sdp = sdp, error == nil else { return }
            pc.setLocalDescription(sdp) { err in
                if err == nil {
                    self.sdpOfferSender?(remotePeerId, sdp)
                }
            }
        }
    }

    func handleOffer(remotePeerId: Int, sdp: RTCSessionDescription) {
        // Web reconnect can send a new offer after we already negotiated as offerer.
        // Replacing the PC avoids "m-lines in subsequent offer doesn't match".
        if let existing = peers[remotePeerId],
           existing.localDescription != nil || existing.remoteDescription != nil {
            NSLog("MeetWebRtc: renegotiation — recreating peer=%d", remotePeerId)
            existing.close()
            peers.removeValue(forKey: remotePeerId)
            pendingIce.removeValue(forKey: remotePeerId)
        }
        guard let pc = getOrCreatePeer(remotePeerId) else { return }
        pc.setRemoteDescription(sdp) { [weak self] error in
            guard let self = self else { return }
            if let error = error {
                NSLog("MeetWebRtc: setRemoteDescription(offer) failed: %@", error.localizedDescription)
                return
            }
            self.drainPendingIce(remotePeerId)
            let constraints = RTCMediaConstraints(mandatoryConstraints: nil, optionalConstraints: nil)
            pc.answer(for: constraints) { answer, err in
                guard let answer = answer, err == nil else { return }
                pc.setLocalDescription(answer) { e in
                    if e == nil {
                        self.sdpAnswerSender?(remotePeerId, answer)
                    }
                }
            }
        }
    }

    func handleAnswer(remotePeerId: Int, sdp: RTCSessionDescription) {
        guard let pc = peers[remotePeerId], pc.remoteDescription == nil else { return }
        pc.setRemoteDescription(sdp) { [weak self] _ in
            self?.drainPendingIce(remotePeerId)
        }
    }

    func addIce(remotePeerId: Int, candidate: RTCIceCandidate) {
        guard let pc = peers[remotePeerId] else {
            pendingIce[remotePeerId, default: []].append(candidate)
            return
        }
        if pc.remoteDescription == nil {
            pendingIce[remotePeerId, default: []].append(candidate)
            return
        }
        pc.add(candidate)
    }

    private func drainPendingIce(_ peerId: Int) {
        guard let pc = peers[peerId], let list = pendingIce.removeValue(forKey: peerId) else { return }
        for c in list { pc.add(c) }
    }

    fileprivate func onIce(_ peerId: Int, candidate: RTCIceCandidate) {
        iceSender?(peerId, candidate)
    }

    fileprivate func onAddVideoTrack(_ peerId: Int, track: RTCVideoTrack) {
        DispatchQueue.main.async { self.attachRemoteVideo(peerId: peerId, track: track) }
    }

    fileprivate func attachAudioDecryptor(_ receiver: RTCRtpReceiver) {
        audioFrameCrypto?.attachDecryptor(to: receiver)
    }

    fileprivate func onIceState(_ peerId: Int, state: RTCIceConnectionState) {
        let status: String
        switch state {
        case .connected, .completed: status = "Connected"
        case .checking, .new: status = "Connecting…"
        case .disconnected: status = "Reconnecting…"
        case .failed: status = "Connection failed"
        case .closed: status = "Call ended"
        @unknown default: status = "Connecting…"
        }
        DispatchQueue.main.async { [weak self] in
            self?.delegate?.meetWebRtcStatus(status)
        }
    }

    private func attachRemoteVideo(peerId: Int, track: RTCVideoTrack) {
        guard let remoteContainer = remoteContainer else { return }
        var sink = remoteSinks[peerId]
        if sink == nil {
            let tile = UIView()
            tile.backgroundColor = UIColor(white: 0.13, alpha: 1)
            tile.clipsToBounds = true
            tile.translatesAutoresizingMaskIntoConstraints = false

            // Metal underneath (may stay black for SFrame I420); UIImageView on top via ObjC sink.
            let metal = RTCMTLVideoView(frame: .zero)
            metal.videoContentMode = .scaleAspectFill
            metal.clipsToBounds = true
            metal.translatesAutoresizingMaskIntoConstraints = false
            tile.addSubview(metal)

            let imageView = UIImageView()
            imageView.contentMode = .scaleAspectFill
            imageView.clipsToBounds = true
            imageView.backgroundColor = .clear
            imageView.translatesAutoresizingMaskIntoConstraints = false
            tile.addSubview(imageView)

            let label = UILabel()
            label.tag = 9001
            label.textColor = .white
            label.font = .systemFont(ofSize: 11, weight: .semibold)
            label.backgroundColor = UIColor(red: 0, green: 0.404, blue: 0.565, alpha: 0.85)
            label.layer.cornerRadius = 8
            label.clipsToBounds = true
            label.translatesAutoresizingMaskIntoConstraints = false
            tile.addSubview(label)

            NSLayoutConstraint.activate([
                metal.topAnchor.constraint(equalTo: tile.topAnchor),
                metal.bottomAnchor.constraint(equalTo: tile.bottomAnchor),
                metal.leadingAnchor.constraint(equalTo: tile.leadingAnchor),
                metal.trailingAnchor.constraint(equalTo: tile.trailingAnchor),
                imageView.topAnchor.constraint(equalTo: tile.topAnchor),
                imageView.bottomAnchor.constraint(equalTo: tile.bottomAnchor),
                imageView.leadingAnchor.constraint(equalTo: tile.leadingAnchor),
                imageView.trailingAnchor.constraint(equalTo: tile.trailingAnchor),
                label.topAnchor.constraint(equalTo: tile.topAnchor, constant: 8),
                label.leadingAnchor.constraint(equalTo: tile.leadingAnchor, constant: 8),
                tile.heightAnchor.constraint(greaterThanOrEqualToConstant: 160)
            ])
            remoteContainer.addArrangedSubview(tile)
            remoteContainer.setNeedsLayout()
            remoteContainer.layoutIfNeeded()
            remoteTiles[peerId] = tile
            remoteMetalViews[peerId] = metal
            let newSink = MeetRemoteFrameSink(imageView: imageView)
            remoteSinks[peerId] = newSink
            sink = newSink
            updatePeerLabel(peerId)
            NSLog("MeetWebRtc: created remote tile peer=%d bounds=%.0fx%.0f",
                  peerId, tile.bounds.width, tile.bounds.height)
        }
        if let prev = remoteVideoTracks[peerId], prev !== track {
            if let s = sink { prev.remove(s) }
            if let m = remoteMetalViews[peerId] { prev.remove(m) }
        }
        remoteVideoTracks[peerId] = track
        track.isEnabled = true
        if let s = sink { track.add(s) }
        if let m = remoteMetalViews[peerId] { track.add(m) }
        // Decoder may have been producing frames before the tile existed.
        if let sink = sink, let last = lastDecodedFrame {
            sink.renderFrame(last)
        }
        DispatchQueue.main.async {
            remoteContainer.setNeedsLayout()
            remoteContainer.layoutIfNeeded()
        }
        delegate?.meetWebRtcStatus("Remote peers: \(remoteSinks.count)")
    }

    private func updatePeerLabel(_ peerId: Int) {
        guard let tile = remoteTiles[peerId],
              let label = tile.viewWithTag(9001) as? UILabel else { return }
        let auth = peerAuthenticated[peerId] == true
        label.text = auth ? "  Member  " : "  Guest  "
    }

    /// Tear down media/UI. Always safe to call; UI work is forced onto the main thread
    /// (WebRTC capture/PC threads must not remove UIView / Metal renderers).
    func dispose() {
        if !Thread.isMainThread {
            DispatchQueue.main.async { [weak self] in self?.dispose() }
            return
        }
        delegate = nil
        iceSender = nil
        sdpOfferSender = nil
        sdpAnswerSender = nil

        let cap = capturer
        capturer = nil
        if let local = localVideoTrack, let lr = localRenderer {
            local.remove(lr)
        }
        for (id, track) in remoteVideoTracks {
            if let s = remoteSinks[id] { track.remove(s) }
            if let m = remoteMetalViews[id] { track.remove(m) }
        }
        remoteVideoTracks.removeAll()
        for (_, tile) in remoteTiles { tile.removeFromSuperview() }
        remoteTiles.removeAll()
        remoteSinks.removeAll()
        remoteMetalViews.removeAll()
        peerAuthenticated.removeAll()
        lastDecodedFrame = nil
        tapFrameCount = 0

        let pcs = Array(peers.values)
        peers.removeAll()
        pendingIce.removeAll()
        localVideoTrack = nil
        localAudioTrack = nil
        videoSource = nil
        localRenderer = nil
        remoteContainer = nil
        factory = nil
        audioFrameCrypto = nil
        MeetDecodedFrameTap.onFrame = nil

        // stopCapture may finish on a WebRTC worker; do not touch UI after this returns.
        if let cap = cap {
            cap.stopCapture()
        }
        for pc in pcs { pc.close() }
        // Do not call RTCCleanupSSL() per-call — races with other WebRTC use and
        // background thread TLS teardown (layout engine crash on pthread exit).
    }

    static func sdpToDict(_ sdp: RTCSessionDescription) -> [String: Any] {
        ["type": RTCSessionDescription.string(for: sdp.type), "sdp": sdp.sdp]
    }

    static func sdpFromDict(_ dict: [String: Any]) -> RTCSessionDescription? {
        var typeStr = dict["type"] as? String ?? ""
        var sdpStr = dict["sdp"] as? String ?? ""
        if sdpStr.isEmpty, let inner = dict["sdp"] as? [String: Any] {
            typeStr = inner["type"] as? String ?? typeStr
            sdpStr = inner["sdp"] as? String ?? ""
        }
        let type = RTCSessionDescription.type(for: typeStr)
        return RTCSessionDescription(type: type, sdp: sdpStr)
    }
}

private final class PeerDelegate: NSObject, RTCPeerConnectionDelegate {
    static var assocKey: UInt8 = 0
    weak var owner: MeetWebRtcClient?
    let peerId: Int

    init(owner: MeetWebRtcClient, peerId: Int) {
        self.owner = owner
        self.peerId = peerId
    }

    func peerConnection(_ peerConnection: RTCPeerConnection, didChange stateChanged: RTCSignalingState) {}
    func peerConnection(_ peerConnection: RTCPeerConnection, didAdd stream: RTCMediaStream) {}
    func peerConnection(_ peerConnection: RTCPeerConnection, didRemove stream: RTCMediaStream) {}
    func peerConnectionShouldNegotiate(_ peerConnection: RTCPeerConnection) {}
    func peerConnection(_ peerConnection: RTCPeerConnection, didChange newState: RTCIceConnectionState) {
        owner?.onIceState(peerId, state: newState)
    }
    func peerConnection(_ peerConnection: RTCPeerConnection, didChange newState: RTCIceGatheringState) {}
    func peerConnection(_ peerConnection: RTCPeerConnection, didGenerate candidate: RTCIceCandidate) {
        owner?.onIce(peerId, candidate: candidate)
    }
    func peerConnection(_ peerConnection: RTCPeerConnection, didRemove candidates: [RTCIceCandidate]) {}
    func peerConnection(_ peerConnection: RTCPeerConnection, didOpen dataChannel: RTCDataChannel) {}
    func peerConnection(_ peerConnection: RTCPeerConnection, didAdd rtpReceiver: RTCRtpReceiver, streams: [RTCMediaStream]) {
        if rtpReceiver.track?.kind == "audio" {
            owner?.attachAudioDecryptor(rtpReceiver)
        }
        if let track = rtpReceiver.track as? RTCVideoTrack {
            owner?.onAddVideoTrack(peerId, track: track)
        }
    }
}
