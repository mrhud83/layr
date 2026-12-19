import Foundation

/// A colour as four bytes in memory order red, green, blue, alpha (so 0xAABBGGRR as a number).
public typealias RGBA = UInt32

public enum Ink {
    public static let clear: RGBA = 0
    public static func hex(_ s: String) -> RGBA {
        var t = s
        if t.hasPrefix("#") { t.removeFirst() }
        let n = UInt32(t, radix: 16) ?? 0xff00ff
        return 0xff00_0000 | ((n & 0xff) << 16) | (n & 0xff00) | ((n >> 16) & 0xff)
    }
    public static func rgb(_ r: Int, _ g: Int, _ b: Int) -> RGBA {
        0xff00_0000 | (UInt32(max(0, min(255, b))) << 16) | (UInt32(max(0, min(255, g))) << 8) | UInt32(max(0, min(255, r)))
    }
    public static func parts(_ c: RGBA) -> (r: Int, g: Int, b: Int) { (Int(c & 0xff), Int((c >> 8) & 0xff), Int((c >> 16) & 0xff)) }
    /// Darker (k < 1) or lighter (k > 1).
    public static func shade(_ c: RGBA, _ k: Double) -> RGBA {
        let p = parts(c)
        return rgb(Int((Double(p.r) * k).rounded()), Int((Double(p.g) * k).rounded()), Int((Double(p.b) * k).rounded()))
    }
    public static func mix(_ a: RGBA, _ b: RGBA, _ t: Double) -> RGBA {
        let p = parts(a), q = parts(b)
        func f(_ x: Int, _ y: Int) -> Int { Int((Double(x) * (1 - t) + Double(y) * t).rounded()) }
        return rgb(f(p.r, q.r), f(p.g, q.g), f(p.b, q.b))
    }
}

/// A small picture made of whole pixels. All game art and the map itself are drawn into these.
public struct Bitmap: Equatable {
    public let w: Int
    public let h: Int
    public var px: [RGBA]

    public init(w: Int, h: Int, fill: RGBA = Ink.clear) {
        self.w = max(1, w); self.h = max(1, h)
        px = [RGBA](repeating: fill, count: self.w * self.h)
    }
    public subscript(x: Int, y: Int) -> RGBA {
        get { x >= 0 && y >= 0 && x < w && y < h ? px[y * w + x] : 0 }
        set { if x >= 0 && y >= 0 && x < w && y < h { px[y * w + x] = newValue } }
    }
    public mutating func fill(_ x: Int, _ y: Int, _ rw: Int, _ rh: Int, _ c: RGBA) {
        let x0 = max(0, x), y0 = max(0, y), x1 = min(w, x + rw), y1 = min(h, y + rh)
        if x1 <= x0 || y1 <= y0 { return }
        for j in y0..<y1 { for i in x0..<x1 { px[j * w + i] = c } }
    }
    /// Draw another bitmap with its top-left corner at (x, y). Clear pixels are skipped.
    /// alpha below 1 blends it in (used for "ghost" players).
    public mutating func blit(_ s: Bitmap, _ x: Int, _ y: Int, alpha: Double = 1) {
        for j in 0..<s.h {
            let dy = y + j
            if dy < 0 || dy >= h { continue }
            for i in 0..<s.w {
                let dx = x + i
                if dx < 0 || dx >= w { continue }
                let c = s.px[j * s.w + i]
                if c >> 24 == 0 { continue }
                px[dy * w + dx] = alpha >= 1 ? c : Ink.mix(px[dy * w + dx], c, alpha)
            }
        }
    }
    /// The same picture, each pixel repeated n times (for big menu art).
    public func scaled(_ n: Int) -> Bitmap {
        var o = Bitmap(w: w * n, h: h * n)
        for j in 0..<h { for i in 0..<w { o.fill(i * n, j * n, n, n, px[j * w + i]) } }
        return o
    }
}
