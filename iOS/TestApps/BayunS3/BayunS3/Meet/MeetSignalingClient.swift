import Foundation
// import SocketIO

/// Socket.IO client matching WebRTC-E2EE server (same events as Android MeetSignalingClient).
@objc protocol MeetSignalingClientDelegate: AnyObject {
    func meetSignalingConnected()
    func meetSignalingDisconnected()
    func meetSignalingRoomCreated(roomId: String, participantId: Int)
    func meetSignalingRoomJoined(roomId: String, participantId: Int)
    func meetSignalingStartCall(remotePeerId: Int, remoteIsAuthenticated: Bool)
    func meetSignalingOffer(sdp: [String: Any], remotePeerId: Int, remoteIsAuthenticated: Bool)
    func meetSignalingAnswer(sdp: [String: Any], remotePeerId: Int, receiverId: Int)
    func meetSignalingIceCandidate(payload: [String: Any], remotePeerId: Int)
    func meetSignalingError(_ message: String)
}

@objcMembers
final class MeetSignalingClient: NSObject {
    private let serverUrl: String
    private weak var delegate: MeetSignalingClientDelegate?
    private var manager: SocketManager?
    private var socket: SocketIOClient?

    init(serverUrl: String, delegate: MeetSignalingClientDelegate) {
        self.serverUrl = serverUrl
        self.delegate = delegate
        super.init()
    }

    func connect() {
        if socket?.status == .connected { return }
        guard let url = URL(string: serverUrl) else {
            delegate?.meetSignalingError("Bad signaling URL")
            return
        }
        let mgr = SocketManager(socketURL: url, config: [
            .forceWebsockets(true),
            .reconnects(true),
            .log(false),
            .compress
        ])
        manager = mgr
        let sock = mgr.defaultSocket
        socket = sock

        sock.on(clientEvent: .connect) { [weak self] _, _ in
            NSLog("MeetSignaling: connected url=%@", self?.serverUrl ?? "")
            Self.onMain { self?.delegate?.meetSignalingConnected() }
        }
        sock.on(clientEvent: .disconnect) { [weak self] _, _ in
            Self.onMain { self?.delegate?.meetSignalingDisconnected() }
        }
        sock.on(clientEvent: .error) { [weak self] data, _ in
            let msg = data.first.map { "\($0)" } ?? "connect_error"
            Self.onMain { self?.delegate?.meetSignalingError(msg) }
        }
        sock.on("room_created") { [weak self] data, _ in
            let roomId = Self.stringArg(data, 0)
            let pid = Self.intArg(data, 1, 1)
            Self.onMain { self?.delegate?.meetSignalingRoomCreated(roomId: roomId, participantId: pid) }
        }
        sock.on("room_joined") { [weak self] data, _ in
            if let dict = data.first as? [String: Any] {
                let roomId = dict["roomId"] as? String ?? ""
                let pid = dict["participantId"] as? Int ?? 2
                Self.onMain { self?.delegate?.meetSignalingRoomJoined(roomId: roomId, participantId: pid) }
            }
        }
        sock.on("start_call") { [weak self] data, _ in
            let remote = Self.intArg(data, 0, -1)
            let auth = Self.boolArg(data, 1)
            NSLog("MeetSignaling: start_call remote=%d auth=%@", remote, auth ? "true" : "false")
            Self.onMain { self?.delegate?.meetSignalingStartCall(remotePeerId: remote, remoteIsAuthenticated: auth) }
        }
        sock.on("webrtc_offer") { [weak self] data, _ in
            let sdp = Self.dictArg(data, 0) ?? [:]
            let remote = Self.intArg(data, 1, -1)
            let auth = Self.boolArg(data, 2)
            NSLog("MeetSignaling: webrtc_offer remote=%d auth=%@", remote, auth ? "true" : "false")
            Self.onMain {
                self?.delegate?.meetSignalingOffer(sdp: sdp, remotePeerId: remote, remoteIsAuthenticated: auth)
            }
        }
        sock.on("webrtc_answer") { [weak self] data, _ in
            let sdp = Self.dictArg(data, 0) ?? [:]
            let remote = Self.intArg(data, 1, -1)
            let receiver = Self.intArg(data, 2, -1)
            Self.onMain {
                self?.delegate?.meetSignalingAnswer(sdp: sdp, remotePeerId: remote, receiverId: receiver)
            }
        }
        sock.on("webrtc_ice_candidate") { [weak self] data, _ in
            let payload = Self.dictArg(data, 0) ?? [:]
            let remote = Self.intArg(data, 1, -1)
            Self.onMain { self?.delegate?.meetSignalingIceCandidate(payload: payload, remotePeerId: remote) }
        }
        sock.on("full_room") { [weak self] _, _ in
            Self.onMain { self?.delegate?.meetSignalingError("Room is full") }
        }
        sock.connect()
    }

    func join(_ roomId: String) {
        socket?.emit("join", roomId)
    }

    func startCall(roomId: String, isAuthenticatedParticipant: Bool) {
        socket?.emit("start_call", roomId, isAuthenticatedParticipant)
    }

    func sendOffer(roomId: String, sdp: [String: Any], isAuthenticatedParticipant: Bool) {
        let body: [String: Any] = [
            "type": "webrtc_offer",
            "sdp": sdp,
            "roomId": roomId,
            "isAuthenticatedParticipant": isAuthenticatedParticipant
        ]
        socket?.emit("webrtc_offer", body)
    }

    func sendAnswer(roomId: String, sdp: [String: Any], remotePeerId: Int) {
        let body: [String: Any] = [
            "type": "webrtc_answer",
            "sdp": sdp,
            "roomId": roomId,
            "remotePeerId": remotePeerId
        ]
        socket?.emit("webrtc_answer", body)
    }

    func sendIce(roomId: String, sdpMLineIndex: Int, candidate: String) {
        let body: [String: Any] = [
            "roomId": roomId,
            "label": sdpMLineIndex,
            "candidate": candidate
        ]
        socket?.emit("webrtc_ice_candidate", body)
    }

    func leave(_ roomId: String) {
        socket?.emit("meeting_left", roomId)
    }

    func disconnect() {
        socket?.removeAllHandlers()
        socket?.disconnect()
        socket = nil
        manager = nil
    }

    private static func onMain(_ work: @escaping () -> Void) {
        if Thread.isMainThread { work() }
        else { DispatchQueue.main.async(execute: work) }
    }

    private static func stringArg(_ data: [Any], _ i: Int) -> String {
        guard data.count > i else { return "" }
        return "\(data[i])"
    }

    private static func intArg(_ data: [Any], _ i: Int, _ def: Int) -> Int {
        guard data.count > i else { return def }
        if let n = data[i] as? Int { return n }
        if let n = data[i] as? NSNumber { return n.intValue }
        return Int("\(data[i])") ?? def
    }

    private static func boolArg(_ data: [Any], _ i: Int) -> Bool {
        guard data.count > i else { return false }
        if let b = data[i] as? Bool { return b }
        if let n = data[i] as? NSNumber { return n.boolValue }
        return ("\(data[i])" as NSString).boolValue
    }

    private static func dictArg(_ data: [Any], _ i: Int) -> [String: Any]? {
        guard data.count > i else { return nil }
        if let d = data[i] as? [String: Any] { return d }
        return nil
    }
}
