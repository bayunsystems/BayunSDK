import Foundation
import CommonCrypto

/// Port of Android MeetSFrameCrypto / WebRTC-E2EE SFrame (AesCm128HmacSha256 + VP8 skip).
@objcMembers
final class MeetSFrameCrypto: NSObject {
    static let guestGroupKey = "JZ/YXprMHpdVjlumEs/0X4mvjKG8tbo="

    private let lock = NSLock()
    private var keyring: [DerivedKeys] = []
    private var outboundKeys: DerivedKeys?
    private var sendCounter: UInt64 = 0
    private var sendKeyId: UInt64 = 1
    private var outboundEncryptEnabled = false
    private var keyGeneration: Int = 0
    private var allowPassThrough: Bool = false
    private var forceMosaicOnly: Bool = false
    private var okCount = 0
    private var failCount = 0
    private var encryptOkCount = 0
    private var encryptFailCount = 0

    private struct DerivedKeys {
        let saltKey: Data
        let encryptionKey: Data
        let authKey: Data
    }

    func clearKeys() {
        lock.lock(); defer { lock.unlock() }
        keyring.removeAll()
        outboundKeys = nil
        outboundEncryptEnabled = false
        sendCounter = 0
        allowPassThrough = false
        forceMosaicOnly = false
        keyGeneration += 1
    }

    func setOutboundKeyId(_ keyId: Int) {
        lock.lock(); defer { lock.unlock() }
        if keyId >= 0 { sendKeyId = UInt64(keyId) }
    }

    var isOutboundEncryptActive: Bool {
        lock.lock(); defer { lock.unlock() }
        return outboundEncryptEnabled && outboundKeys != nil
    }

    /// Enable outbound encrypt only after encrypt→decrypt self-test (simulator-safe fallback).
    @discardableResult
    func enableOutboundEncryptIfReady() -> Bool {
        lock.lock(); defer { lock.unlock() }
        guard outboundKeys != nil else {
            outboundEncryptEnabled = false
            return false
        }
        if !selfTestOutboundEncryptLocked() {
            outboundEncryptEnabled = false
            NSLog("MeetSFrame: outbound encrypt self-test FAILED — keeping clear outbound")
            return false
        }
        outboundEncryptEnabled = true
        NSLog("MeetSFrame: outbound encrypt ENABLED keyId=%llu", sendKeyId)
        return true
    }

    /// Encrypt encoded media. When disabled, returns frame unchanged. On failure while enabled, returns nil.
    func encrypt(frame: Data, video: Bool) -> Data? {
        lock.lock(); defer { lock.unlock() }
        guard outboundEncryptEnabled, outboundKeys != nil else { return frame }
        guard !frame.isEmpty else { return frame }
        if let out = encryptUnlocked(frame: frame, video: video) {
            encryptOkCount += 1
            if encryptOkCount <= 3 || encryptOkCount % 120 == 0 {
                NSLog("MeetSFrame: encrypt ok #%d plain=%d out=%d",
                      encryptOkCount, frame.count, out.count)
            }
            return out
        }
        encryptFailCount += 1
        return nil
    }

    func setAllowCiphertextPassThrough(_ allow: Bool) {
        lock.lock(); defer { lock.unlock() }
        if allow && !allowPassThrough { keyGeneration += 1 }
        allowPassThrough = allow
    }

    var allowsCiphertextPassThrough: Bool {
        lock.lock(); defer { lock.unlock() }
        return allowPassThrough || forceMosaicOnly
    }

    func setForceMosaicOnly(_ force: Bool) {
        lock.lock(); defer { lock.unlock() }
        if force != forceMosaicOnly {
            forceMosaicOnly = force
            keyGeneration += 1
        }
    }

    var isForceMosaicOnly: Bool {
        lock.lock(); defer { lock.unlock() }
        return forceMosaicOnly
    }

    var currentKeyGeneration: Int {
        lock.lock(); defer { lock.unlock() }
        return keyGeneration
    }

    var isReady: Bool {
        lock.lock(); defer { lock.unlock() }
        return !keyring.isEmpty
    }

    func setGuestKey() throws {
        let derived = try Self.derive(Self.latin1Bytes(Self.guestGroupKey))
        lock.lock(); defer { lock.unlock() }
        addDerivedLocked(derived)
        outboundKeys = derived
    }

    func setLockingKey(_ lockingKey: String) throws {
        guard !lockingKey.isEmpty else { throw MeetSFrameError.emptyKey }
        var installed: DerivedKeys?
        if let b64 = Data(base64Encoded: lockingKey) {
            let d = try Self.derive(b64)
            lock.lock()
            addDerivedLocked(d)
            lock.unlock()
            installed = d
        }
        do {
            let latin = try Self.derive(Self.latin1Bytes(lockingKey))
            lock.lock()
            addDerivedLocked(latin)
            if installed == nil { installed = latin }
            lock.unlock()
        } catch {
            if installed == nil { throw error }
        }
        lock.lock()
        if let installed = installed { outboundKeys = installed }
        lock.unlock()
    }

    func setRawKeyMaterial(_ ikm: Data) throws {
        lock.lock(); defer { lock.unlock() }
        guard !ikm.isEmpty else { throw MeetSFrameError.emptyKey }
        let derived = try Self.derive(ikm)
        addDerivedLocked(derived)
        outboundKeys = derived
    }

    private func addDerivedLocked(_ derived: DerivedKeys) {
        if !keyring.contains(where: { $0.saltKey == derived.saltKey && $0.encryptionKey == derived.encryptionKey }) {
            keyring.append(derived)
            keyGeneration += 1
        }
    }

    /// Caller must hold `lock`.
    private func selfTestOutboundEncryptLocked() -> Bool {
        guard let keys = outboundKeys else { return false }
        let wasEnabled = outboundEncryptEnabled
        let savedCounter = sendCounter
        outboundEncryptEnabled = true
        sendCounter = 0
        var payload = Data((1...64).map { UInt8($0) })
        payload[0] = 0x01 // VP8 delta → skip 3
        let enc = encryptUnlocked(frame: payload, video: true)
        outboundEncryptEnabled = wasEnabled
        sendCounter = savedCounter
        guard let enc = enc, enc.count > payload.count else { return false }
        guard let plain = Self.decryptWith(keys: keys, frame: enc, skip: 3, video: true),
              plain.count == payload.count else { return false }
        return plain == payload
    }

    /// Caller must hold `lock` and have outboundEncryptEnabled/outboundKeys set.
    private func encryptUnlocked(frame: Data, video: Bool) -> Data? {
        guard let keys = outboundKeys else { return nil }
        var skip = video ? Self.vp8HeaderLength(frame) : 0
        if skip > frame.count { skip = 0 }
        let counter = sendCounter
        sendCounter &+= 1
        let header = Self.generateHeader(signature: false, keyId: sendKeyId, counter: counter)
        let iv = Self.generateIv(keyId: sendKeyId, counter: counter, salt: keys.saltKey)
        guard let encryptedPayload = Self.aesCtr(key: keys.encryptionKey, iv: iv, data: frame) else {
            return nil
        }
        let authTagLen = video ? 10 : 4
        var out = Data(count: skip + header.count + encryptedPayload.count + authTagLen)
        if skip > 0 {
            out.replaceSubrange(0..<skip, with: frame.subdata(in: 0..<skip))
        }
        out.replaceSubrange(skip..<(skip + header.count), with: header)
        let encStart = skip + header.count
        out.replaceSubrange(encStart..<(encStart + encryptedPayload.count), with: encryptedPayload)
        var mac = Data(count: Int(CC_SHA256_DIGEST_LENGTH))
        mac.withUnsafeMutableBytes { macBuf in
            keys.authKey.withUnsafeBytes { keyBuf in
                out.withUnsafeBytes { outBuf in
                    let base = outBuf.baseAddress!.advanced(by: skip)
                    CCHmac(CCHmacAlgorithm(kCCHmacAlgSHA256),
                           keyBuf.baseAddress, keys.authKey.count,
                           base, header.count + encryptedPayload.count,
                           macBuf.baseAddress)
                }
            }
        }
        let tagStart = encStart + encryptedPayload.count
        out.replaceSubrange(tagStart..<(tagStart + authTagLen), with: mac.prefix(authTagLen))
        return out
    }

    /// Returns plaintext or nil on failure (video auth tag 10 + VP8 skip candidates).
    func decrypt(encryptedFrame: Data, preferVp8Skip: Bool) -> Data? {
        lock.lock(); defer { lock.unlock() }
        if forceMosaicOnly { return nil }
        guard !keyring.isEmpty, encryptedFrame.count >= 2 else { return nil }
        let skips = Self.buildSkipCandidates(encryptedFrame, preferVp8: preferVp8Skip)
        for keys in keyring {
            for skip in skips {
                if let plain = Self.decryptWith(keys: keys, frame: encryptedFrame, skip: skip, video: true) {
                    okCount += 1
                    return plain
                }
            }
        }
        failCount += 1
        return nil
    }

    /// Audio SFrame decrypt (auth tag 4, skip 0). Used by native FrameDecryptor.
    @objc func decryptAudioFrame(_ encryptedFrame: Data) -> Data? {
        lock.lock(); defer { lock.unlock() }
        if forceMosaicOnly { return nil }
        guard !keyring.isEmpty, encryptedFrame.count >= 2 else { return nil }
        for keys in keyring {
            if let plain = Self.decryptWith(keys: keys, frame: encryptedFrame, skip: 0, video: false) {
                okCount += 1
                return plain
            }
        }
        failCount += 1
        return nil
    }

    /// Clear-audio pass-through when keys settled (not mosaic-only).
    @objc var allowAudioPassThrough: Bool {
        lock.lock(); defer { lock.unlock() }
        return allowPassThrough && !forceMosaicOnly
    }

    /// Wrong-key CTR (ignore MAC) for mosaic pattern generation.
    func decryptIgnoringMac(encryptedFrame: Data, preferVp8Skip: Bool) -> Data? {
        lock.lock(); defer { lock.unlock() }
        guard !keyring.isEmpty else { return nil }
        let skips = Self.buildSkipCandidates(encryptedFrame, preferVp8: preferVp8Skip)
        for keys in keyring {
            for skip in skips {
                if let plain = Self.decryptCtrOnly(keys: keys, frame: encryptedFrame, skip: skip, video: true) {
                    return plain
                }
            }
        }
        return nil
    }

    // MARK: - Crypto helpers

    private enum MeetSFrameError: Error { case emptyKey, deriveFailed, cryptFailed }

    private static func latin1Bytes(_ s: String) -> Data {
        var d = Data(capacity: s.utf16.count)
        for u in s.utf16 { d.append(UInt8(u & 0xff)) }
        return d
    }

    private static func derive(_ ikm: Data) throws -> DerivedKeys {
        let saltKey = try hkdf(ikm: ikm, salt: Data("SFrameSaltKey".utf8), length: 16)
        let enc = try hkdf(ikm: ikm, salt: Data("SFrameEncryptionKey".utf8), length: 16)
        let auth = try hkdf(ikm: ikm, salt: Data("SFrameAuthenticationKey".utf8), length: 32)
        return DerivedKeys(saltKey: saltKey, encryptionKey: enc, authKey: auth)
    }

    private static func hkdf(ikm: Data, salt: Data, length: Int) throws -> Data {
        var prk = Data(count: Int(CC_SHA256_DIGEST_LENGTH))
        prk.withUnsafeMutableBytes { prkBuf in
            salt.withUnsafeBytes { saltBuf in
                ikm.withUnsafeBytes { ikmBuf in
                    CCHmac(CCHmacAlgorithm(kCCHmacAlgSHA256),
                           saltBuf.baseAddress, salt.count,
                           ikmBuf.baseAddress, ikm.count,
                           prkBuf.baseAddress)
                }
            }
        }
        var okm = Data(count: Int(CC_SHA256_DIGEST_LENGTH))
        var info = Data()
        info.append(0x01)
        okm.withUnsafeMutableBytes { okmBuf in
            prk.withUnsafeBytes { prkBuf in
                info.withUnsafeBytes { infoBuf in
                    CCHmac(CCHmacAlgorithm(kCCHmacAlgSHA256),
                           prkBuf.baseAddress, prk.count,
                           infoBuf.baseAddress, info.count,
                           okmBuf.baseAddress)
                }
            }
        }
        return okm.prefix(length)
    }

    private static func buildSkipCandidates(_ frame: Data, preferVp8: Bool) -> [Int] {
        let vp8 = vp8HeaderLength(frame)
        if preferVp8 { return uniqueSkips([vp8, 0, 3, 10]) }
        return uniqueSkips([0, vp8, 3, 10])
    }

    private static func uniqueSkips(_ values: [Int]) -> [Int] {
        var out: [Int] = []
        for v in values where v >= 0 && !out.contains(v) { out.append(v) }
        return out
    }

    private static func vp8HeaderLength(_ buffer: Data) -> Int {
        guard buffer.count >= 3 else { return 0 }
        let isKey = (buffer[0] & 0x01) == 0
        if isKey { return buffer.count >= 10 ? 10 : 0 }
        return 3
    }

    private struct Header {
        let signature: Bool
        let keyId: UInt64
        let counter: UInt64
        let length: Int
    }

    private static func generateHeader(signature: Bool, keyId: UInt64, counter: UInt64) -> Data {
        let x = keyId > 7
        let k = x ? bytesFor(keyId) : Int(keyId)
        let len = bytesFor(counter)
        var header = Data(count: x ? 1 + k + len : 1 + len)
        var meta = signature ? 1 : 0
        meta = (meta << 3) | (len & 0x07)
        meta = (meta << 1) | (x ? 1 : 0)
        meta = (meta << 3) | (k & 0x07)
        header[0] = UInt8(meta & 0xff)
        if x {
            for i in 0..<k {
                header[1 + i] = UInt8((keyId >> ((k - 1 - i) * 8)) & 0xff)
            }
        }
        let ini = x ? k + 1 : 1
        for i in 0..<len {
            header[ini + i] = UInt8((counter >> ((len - 1 - i) * 8)) & 0xff)
        }
        return header
    }

    private static func bytesFor(_ v: UInt64) -> Int {
        if v == 0 { return 1 }
        var n = 0
        var x = v
        while x > 0 {
            n += 1
            x >>= 8
        }
        return n
    }

    private static func parseHeader(_ buffer: Data, offset: Int) -> Header? {
        guard buffer.count - offset >= 1 else { return nil }
        let metadata = Int(buffer[offset])
        let s = (metadata & 0x80) != 0
        let len = (metadata >> 4) & 0x07
        let x = (metadata & 0x08) != 0
        let k = metadata & 0x07
        var keyId: UInt64 = 0
        if x {
            guard buffer.count - offset >= 1 + k + len else { return nil }
            for i in 0..<k {
                keyId = (keyId << 8) | UInt64(buffer[offset + 1 + i])
            }
        } else {
            keyId = UInt64(k)
        }
        let ini = x ? k + 1 : 1
        guard buffer.count - offset >= ini + len else { return nil }
        var counter: UInt64 = 0
        for i in 0..<len {
            counter = (counter << 8) | UInt64(buffer[offset + ini + i])
        }
        let headerLen = x ? k + len + 1 : len + 1
        return Header(signature: s, keyId: keyId, counter: counter, length: headerLen)
    }

    private static func decryptWith(keys: DerivedKeys, frame: Data, skip: Int, video: Bool) -> Data? {
        guard let slice = sliceFrame(frame, skip: skip, video: video) else { return nil }
        var mac = Data(count: Int(CC_SHA256_DIGEST_LENGTH))
        let macLen = slice.authTagLen
        let updateLen = slice.header.length + (slice.encEnd - slice.encStart)
        mac.withUnsafeMutableBytes { macBuf in
            keys.authKey.withUnsafeBytes { keyBuf in
                frame.withUnsafeBytes { frameBuf in
                    let base = frameBuf.baseAddress!.advanced(by: skip)
                    CCHmac(CCHmacAlgorithm(kCCHmacAlgSHA256),
                           keyBuf.baseAddress, keys.authKey.count,
                           base, updateLen,
                           macBuf.baseAddress)
                }
            }
        }
        for i in 0..<macLen {
            if frame[slice.authStart + i] != mac[i] { return nil }
        }
        return ctrDecryptPayload(keys: keys, frame: frame, skip: skip, slice: slice)
    }

    private static func decryptCtrOnly(keys: DerivedKeys, frame: Data, skip: Int, video: Bool) -> Data? {
        guard let slice = sliceFrame(frame, skip: skip, video: video) else { return nil }
        return ctrDecryptPayload(keys: keys, frame: frame, skip: skip, slice: slice)
    }

    private struct FrameSlice {
        let header: Header
        let authTagLen: Int
        let authStart: Int
        let encStart: Int
        let encEnd: Int
    }

    private static func sliceFrame(_ frame: Data, skip: Int, video: Bool) -> FrameSlice? {
        guard skip < frame.count, let header = parseHeader(frame, offset: skip) else { return nil }
        let authTagLen = video ? 10 : 4
        var extrabytes = 0
        if header.signature {
            let sig = signatureExtraBytes(frame, skip: skip, authTagLen: authTagLen)
            if sig < 0 { return nil }
            extrabytes = sig
        }
        let frameLength = frame.count - extrabytes - skip
        if frameLength <= header.length + authTagLen { return nil }
        let authStart = skip + frameLength - authTagLen
        let encStart = skip + header.length
        let encEnd = authStart
        if encEnd <= encStart { return nil }
        return FrameSlice(header: header, authTagLen: authTagLen, authStart: authStart,
                          encStart: encStart, encEnd: encEnd)
    }

    private static func signatureExtraBytes(_ frame: Data, skip: Int, authTagLen: Int) -> Int {
        let signatureLen = 64
        if frame.count - skip < signatureLen + 1 + authTagLen { return -1 }
        var end = frame.count
        end -= signatureLen
        let num = Int(frame[end - 1])
        end -= 1
        end -= num * authTagLen
        if end < skip { return -1 }
        return frame.count - end
    }

    private static func ctrDecryptPayload(keys: DerivedKeys, frame: Data, skip: Int, slice: FrameSlice) -> Data? {
        let encrypted = frame.subdata(in: slice.encStart..<slice.encEnd)
        let iv = generateIv(keyId: slice.header.keyId, counter: slice.header.counter, salt: keys.saltKey)
        guard var payload = aesCtr(key: keys.encryptionKey, iv: iv, data: encrypted) else { return nil }
        if skip > 0 && payload.count >= skip {
            payload.replaceSubrange(0..<skip, with: frame.subdata(in: 0..<skip))
        }
        return payload
    }

    private static func generateIv(keyId: UInt64, counter: UInt64, salt: Data) -> Data {
        var iv = Data(count: 16)
        for i in 0..<8 {
            iv[i] = UInt8((keyId >> (56 - i * 8)) & 0xff)
            iv[8 + i] = UInt8((counter >> (56 - i * 8)) & 0xff)
        }
        for i in 0..<16 {
            iv[i] = iv[i] ^ salt[i]
        }
        return iv
    }

    private static func aesCtr(key: Data, iv: Data, data: Data) -> Data? {
        var out = Data(count: data.count)
        var numBytesEncrypted: size_t = 0
        var cryptor: CCCryptorRef?
        let status = key.withUnsafeBytes { keyBuf in
            iv.withUnsafeBytes { ivBuf in
                CCCryptorCreateWithMode(
                    CCOperation(kCCDecrypt),
                    CCMode(kCCModeCTR),
                    CCAlgorithm(kCCAlgorithmAES),
                    CCPadding(ccNoPadding),
                    ivBuf.baseAddress,
                    keyBuf.baseAddress, key.count,
                    nil, 0, 0,
                    CCModeOptions(kCCModeOptionCTR_BE),
                    &cryptor)
            }
        }
        guard status == kCCSuccess, let cryptor = cryptor else { return nil }
        defer { CCCryptorRelease(cryptor) }
        let update = out.withUnsafeMutableBytes { outBuf in
            data.withUnsafeBytes { dataBuf in
                CCCryptorUpdate(cryptor,
                                dataBuf.baseAddress, data.count,
                                outBuf.baseAddress, data.count,
                                &numBytesEncrypted)
            }
        }
        guard update == kCCSuccess else { return nil }
        return out
    }
}
