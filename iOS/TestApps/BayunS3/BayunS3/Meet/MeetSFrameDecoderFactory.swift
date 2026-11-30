import Foundation
import WebRTC
import CoreVideo

/// Decoded-frame tap: paint remote UIImageView even when VideoTrack→renderer is silent.
enum MeetDecodedFrameTap {
    static var onFrame: ((RTCVideoFrame) -> Void)?
}

/// Decrypts SFrame then feeds clear VP8 to MeetSFrameVp8Decoder (libvpx).
/// NOTE: RTCVideoDecoderVP8 is a native-only stub — ObjC decode/setCallback are no-ops
/// (RTC_NOTREACHED). Never use it as an ObjC "inner" decoder.
final class MeetSFrameDecoderFactory: NSObject, RTCVideoDecoderFactory {
    private let crypto: MeetSFrameCrypto

    init(crypto: MeetSFrameCrypto) {
        self.crypto = crypto
        super.init()
    }

    func createDecoder(_ info: RTCVideoCodecInfo) -> RTCVideoDecoder? {
        let inner = MeetSFrameVp8Decoder()
        NSLog("MeetSFrame: createDecoder codec=%@ inner=%@", info.name, inner.implementationName())
        return MeetSFrameDecoder(inner: inner, crypto: crypto, preferVp8Skip: true)
    }

    func supportedCodecs() -> [RTCVideoCodecInfo] {
        // SFrame clear-prefix is VP8-only.
        let fromApi = RTCVideoDecoderVP8.supportedCodecs()
        if !fromApi.isEmpty { return fromApi }
        return [RTCVideoCodecInfo(name: "VP8")]
    }
}

private final class MeetSFrameDecoder: NSObject, RTCVideoDecoder {
    private let inner: RTCVideoDecoder
    private let crypto: MeetSFrameCrypto
    private let preferVp8Skip: Bool
    private var callback: RTCVideoDecoderCallback?
    private var waitForKeyframe = true
    private var seenKeyGeneration = -1
    private var skippedWaitingKey = 0
    private var okCount = 0
    private var failCount = 0
    private var callbackCount = 0
    private var lastWidth: Int32 = 640
    private var lastHeight: Int32 = 480
    private var retainedPlain: NSData?

    init(inner: RTCVideoDecoder, crypto: MeetSFrameCrypto, preferVp8Skip: Bool) {
        self.inner = inner
        self.crypto = crypto
        self.preferVp8Skip = preferVp8Skip
        super.init()
    }

    func setCallback(_ callback: @escaping RTCVideoDecoderCallback) {
        let wrapped: RTCVideoDecoderCallback = { [weak self] frame in
            guard let self = self else { return }
            self.callbackCount += 1
            if self.callbackCount <= 3 || self.callbackCount % 120 == 0 {
                NSLog("MeetSFrame: decoder callback #%d %dx%d tap=%@",
                      self.callbackCount, frame.width, frame.height,
                      MeetDecodedFrameTap.onFrame != nil ? "yes" : "nil")
            }
            callback(frame)
            MeetDecodedFrameTap.onFrame?(frame)
        }
        self.callback = wrapped
        inner.setCallback(wrapped)
        NSLog("MeetSFrame: setCallback on %@", inner.implementationName())
    }

    func startDecode(withNumberOfCores numberOfCores: Int32) -> Int {
        waitForKeyframe = true
        return Int(inner.startDecode(withNumberOfCores: numberOfCores))
    }

    func release() -> Int {
        callback = nil
        retainedPlain = nil
        return Int(inner.release())
    }

    private func isKeyframe(encodedImage: RTCEncodedImage, wireOrPlain: Data) -> Bool {
        if encodedImage.frameType == .videoFrameKey {
            return true
        }
        if !wireOrPlain.isEmpty, (wireOrPlain[0] & 0x01) == 0 {
            return true
        }
        return false
    }

    func decode(_ encodedImage: RTCEncodedImage,
                missingFrames: Bool,
                codecSpecificInfo info: RTCCodecSpecificInfo?,
                renderTimeMs: Int64) -> Int {
        let buffer = Data(encodedImage.buffer as Data)
        guard buffer.count > 0 else { return -1 }
        let gen = crypto.currentKeyGeneration
        if gen != seenKeyGeneration {
            seenKeyGeneration = gen
            waitForKeyframe = true
            NSLog("MeetSFrame: key generation=%d — waiting for keyframe", gen)
        }
        guard crypto.isReady else {
            waitForKeyframe = true
            return -1
        }

        var plain = crypto.decrypt(encryptedFrame: buffer, preferVp8Skip: preferVp8Skip)
        if plain == nil, preferVp8Skip {
            plain = crypto.decrypt(encryptedFrame: buffer, preferVp8Skip: false)
        }

        if let plain = plain {
            let isKey = isKeyframe(encodedImage: encodedImage, wireOrPlain: plain)
                || isKeyframe(encodedImage: encodedImage, wireOrPlain: buffer)
            if waitForKeyframe && !isKey && skippedWaitingKey < 90 {
                skippedWaitingKey += 1
                return -1
            }
            if encodedImage.encodedWidth > 0 { lastWidth = encodedImage.encodedWidth }
            if encodedImage.encodedHeight > 0 { lastHeight = encodedImage.encodedHeight }
            let width = encodedImage.encodedWidth > 0 ? encodedImage.encodedWidth : lastWidth
            let height = encodedImage.encodedHeight > 0 ? encodedImage.encodedHeight : lastHeight

            // Mutate pipeline image in place with contiguous plaintext.
            let nsPlain = NSData(bytes: (plain as NSData).bytes, length: plain.count)
            retainedPlain = nsPlain
            encodedImage.buffer = nsPlain as Data
            if encodedImage.encodedWidth <= 0 { encodedImage.encodedWidth = width }
            if encodedImage.encodedHeight <= 0 { encodedImage.encodedHeight = height }
            if isKey { encodedImage.frameType = .videoFrameKey }

            let callbacksBefore = callbackCount
            let status = Int(inner.decode(encodedImage,
                                          missingFrames: missingFrames,
                                          codecSpecificInfo: info,
                                          renderTimeMs: renderTimeMs))
            let gotFrame = callbackCount > callbacksBefore

            if status == 0 && gotFrame {
                waitForKeyframe = false
                skippedWaitingKey = 0
                okCount += 1
                if okCount <= 3 || okCount % 120 == 0 {
                    NSLog("MeetSFrame: decrypt+libvpx ok #%d %dx%d key=%@",
                          okCount, width, height, isKey ? "yes" : "no")
                }
                return status
            }

            // Decrypt OK but libvpx rejected / no picture yet — mosaic only if pass-through.
            waitForKeyframe = true
            skippedWaitingKey = 0
            failCount += 1
            if failCount <= 8 || failCount % 60 == 0 {
                NSLog("MeetSFrame: libvpx status=%d cbΔ=%d — %@",
                      status, gotFrame ? 1 : 0,
                      crypto.allowsCiphertextPassThrough ? "mosaic" : "wait")
            }
            if crypto.allowsCiphertextPassThrough {
                return emitMacroblockMosaic(encodedImage: encodedImage, pattern: plain)
            }
            return status == 0 ? -1 : status
        }

        failCount += 1
        if failCount <= 5 || failCount % 60 == 0 {
            let b0 = buffer.isEmpty ? 0 : Int(buffer[0])
            NSLog("MeetSFrame: decrypt fail #%d len=%d b0=0x%02x ready=%@ pass=%@",
                  failCount, buffer.count, b0,
                  crypto.isReady ? "yes" : "no",
                  crypto.allowsCiphertextPassThrough ? "yes" : "no")
        }
        if crypto.allowsCiphertextPassThrough {
            let isKey = isKeyframe(encodedImage: encodedImage, wireOrPlain: buffer)
            if waitForKeyframe && !isKey && skippedWaitingKey < 90 {
                skippedWaitingKey += 1
                return -1
            }
            waitForKeyframe = false
            skippedWaitingKey = 0
            var pattern = crypto.decryptIgnoringMac(encryptedFrame: buffer, preferVp8Skip: preferVp8Skip)
            if pattern == nil, preferVp8Skip {
                pattern = crypto.decryptIgnoringMac(encryptedFrame: buffer, preferVp8Skip: false)
            }
            return emitMacroblockMosaic(encodedImage: encodedImage, pattern: pattern ?? buffer)
        }
        waitForKeyframe = true
        return -1
    }

    func implementationName() -> String {
        "MeetSFrame/\(inner.implementationName())"
    }

    private func emitMacroblockMosaic(encodedImage: RTCEncodedImage, pattern: Data) -> Int {
        guard let callback = callback else { return -1 }
        var w = Int(encodedImage.encodedWidth > 1 ? encodedImage.encodedWidth : lastWidth)
        var h = Int(encodedImage.encodedHeight > 1 ? encodedImage.encodedHeight : lastHeight)
        w = max(2, w & ~1)
        h = max(2, h & ~1)
        lastWidth = Int32(w)
        lastHeight = Int32(h)

        let noise = crypto.decryptIgnoringMac(encryptedFrame: pattern, preferVp8Skip: preferVp8Skip) ?? pattern
        let block = 16
        let bw = (w + block - 1) / block
        let bh = (h + block - 1) / block
        var blockY = [Int](repeating: 128, count: bw * bh)
        var blockU = [Int](repeating: 128, count: bw * bh)
        var blockV = [Int](repeating: 128, count: bw * bh)
        let plen = max(1, noise.count)
        for by in 0..<bh {
            for bx in 0..<bw {
                let bi = by * bw + bx
                let off = (32 + bi * 7) % plen
                let b0 = Int(noise[off])
                let b1 = Int(noise[(off + 1) % plen])
                let b2 = Int(noise[(off + 2) % plen])
                let b3 = Int(noise[(off + 3) % plen])
                blockY[bi] = 48 + ((b0 * 3 + b3) % 160)
                blockU[bi] = 96 + ((b1 + b3) % 64)
                blockV[bi] = 96 + ((b2 + b0) % 64)
            }
        }
        var softY = blockY
        var softU = blockU
        var softV = blockV
        for by in 0..<bh {
            for bx in 0..<bw {
                let bi = by * bw + bx
                var ySum = blockY[bi] * 2, uSum = blockU[bi] * 2, vSum = blockV[bi] * 2, n = 2
                if bx > 0 { ySum += blockY[bi - 1]; uSum += blockU[bi - 1]; vSum += blockV[bi - 1]; n += 1 }
                if bx + 1 < bw { ySum += blockY[bi + 1]; uSum += blockU[bi + 1]; vSum += blockV[bi + 1]; n += 1 }
                if by > 0 { ySum += blockY[bi - bw]; uSum += blockU[bi - bw]; vSum += blockV[bi - bw]; n += 1 }
                if by + 1 < bh { ySum += blockY[bi + bw]; uSum += blockU[bi + bw]; vSum += blockV[bi + bw]; n += 1 }
                softY[bi] = ySum / n
                softU[bi] = uSum / n
                softV[bi] = vSum / n
            }
        }

        var pixelBuffer: CVPixelBuffer?
        let attrs: [String: Any] = [
            kCVPixelBufferIOSurfacePropertiesKey as String: [:]
        ]
        let status = CVPixelBufferCreate(kCFAllocatorDefault, w, h,
                                         kCVPixelFormatType_420YpCbCr8BiPlanarFullRange,
                                         attrs as CFDictionary, &pixelBuffer)
        guard status == kCVReturnSuccess, let pb = pixelBuffer else { return -1 }
        CVPixelBufferLockBaseAddress(pb, [])
        defer { CVPixelBufferUnlockBaseAddress(pb, []) }
        guard let yBase = CVPixelBufferGetBaseAddressOfPlane(pb, 0),
              let uvBase = CVPixelBufferGetBaseAddressOfPlane(pb, 1) else { return -1 }
        let yStride = CVPixelBufferGetBytesPerRowOfPlane(pb, 0)
        let uvStride = CVPixelBufferGetBytesPerRowOfPlane(pb, 1)
        let yPtr = yBase.assumingMemoryBound(to: UInt8.self)
        let uvPtr = uvBase.assumingMemoryBound(to: UInt8.self)
        for row in 0..<h {
            let by = row / block
            let sub = row & 3
            for col in 0..<w {
                let bx = col / block
                let bi = by * bw + bx
                var y = softY[bi] + sub - 1
                y = min(235, max(16, y))
                yPtr[row * yStride + col] = UInt8(y)
            }
        }
        for row in 0..<(h / 2) {
            let by = min(bh - 1, row / (block / 2))
            for col in 0..<(w / 2) {
                let bx = min(bw - 1, col / (block / 2))
                let bi = by * bw + bx
                let idx = row * uvStride + col * 2
                uvPtr[idx] = UInt8(softU[bi])
                uvPtr[idx + 1] = UInt8(softV[bi])
            }
        }
        let rtcBuffer = RTCCVPixelBuffer(pixelBuffer: pb)
        let ts = encodedImage.timeStamp
        let frame = RTCVideoFrame(buffer: rtcBuffer, rotation: encodedImage.rotation, timeStampNs: Int64(ts) * 1_000_000)
        callback(frame)
        return 0
    }
}
