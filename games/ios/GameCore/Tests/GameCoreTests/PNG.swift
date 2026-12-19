import Foundation
@testable import GameCore

/// A tiny PNG writer (no compression) so tests can save what the renderers draw and a person can look at it.
enum PNG {
    static func crc(_ bytes: [UInt8]) -> UInt32 {
        var c: UInt32 = 0xffff_ffff
        for b in bytes {
            c ^= UInt32(b)
            for _ in 0..<8 { c = (c & 1) != 0 ? (c >> 1) ^ 0xedb8_8320 : c >> 1 }
        }
        return ~c
    }
    static func be(_ v: UInt32) -> [UInt8] { [UInt8(v >> 24), UInt8((v >> 16) & 255), UInt8((v >> 8) & 255), UInt8(v & 255)] }
    static func chunk(_ type: String, _ data: [UInt8]) -> [UInt8] {
        let body = Array(type.utf8) + data
        return be(UInt32(data.count)) + body + be(crc(body))
    }
    static func encode(_ b: Bitmap) -> Data {
        var raw: [UInt8] = []
        raw.reserveCapacity(b.h * (b.w * 4 + 1))
        for j in 0..<b.h {
            raw.append(0)
            for i in 0..<b.w {
                let c = b.px[j * b.w + i]
                raw += [UInt8(c & 255), UInt8((c >> 8) & 255), UInt8((c >> 16) & 255), UInt8(c >> 24)]
            }
        }
        var z: [UInt8] = [0x78, 0x01]
        var i = 0
        while i < raw.count {
            let n = min(65535, raw.count - i), last: UInt8 = i + n >= raw.count ? 1 : 0
            z += [last, UInt8(n & 255), UInt8(n >> 8), UInt8(~n & 255), UInt8((~n >> 8) & 255)]
            z += raw[i..<(i + n)]
            i += n
        }
        var a: UInt32 = 1, s: UInt32 = 0
        for v in raw { a = (a + UInt32(v)) % 65521; s = (s + a) % 65521 }
        z += be((s << 16) | a)
        var out: [UInt8] = [137, 80, 78, 71, 13, 10, 26, 10]
        out += chunk("IHDR", be(UInt32(b.w)) + be(UInt32(b.h)) + [8, 6, 0, 0, 0])
        out += chunk("IDAT", z)
        out += chunk("IEND", [])
        return Data(out)
    }
    /// Saves into the folder named by SHOTS_DIR, if set. Does nothing otherwise.
    static func save(_ b: Bitmap, _ name: String, scale: Int = 3) {
        guard let dir = ProcessInfo.processInfo.environment["SHOTS_DIR"] else { return }
        try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try? encode(b.scaled(scale)).write(to: URL(fileURLWithPath: dir).appendingPathComponent(name + ".png"))
    }
}
