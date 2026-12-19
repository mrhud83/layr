import Foundation

/// The scanner: hold the phone up and turn on the spot. Hidden things show as beams of light on the
/// horizon in their direction; the taller and steadier the beam, the closer you are.
/// It is a light overlay driven by the compass, not camera AR.
public final class ScannerRenderer {
    public struct Reading {
        public init() {}
        public var mid: ScanItem?      // what the sights are on
        public var left = 0            // beams out of view to the left
        public var right = 0
    }
    public static let fov = 66.0

    /// What a scanner pointed along `heading` is looking at, without drawing anything.
    public static func read(heading: Double, scan: [ScanItem]) -> Reading {
        var r = Reading()
        var best = 9.0
        for it in scan {
            let d = Geo.angDiff(heading, it.brg)
            if abs(d) > fov / 2 { if d < 0 { r.left += 1 } else { r.right += 1 }; continue }
            if abs(d) < best { best = abs(d); r.mid = it }
        }
        return r
    }
    private struct Star { var az: Double; var alt: Double; var ph: Int; var big: Bool }

    public private(set) var w = 132
    public private(set) var h = 200
    private var sky: [RGBA] = []
    private var accent: RGBA = 0
    private var stars: [Star] = []
    private var out = Bitmap(w: 132, h: 200)
    private let art = Art.shared
    private static let glyphs: [Int: [String]] = [
        0: ["X...X", "XX..X", "X.X.X", "X..XX", "X...X"], 90: ["XXXX.", "X....", "XXX..", "X....", "XXXX."],
        180: [".XXXX", "X....", ".XXX.", "....X", "XXXX."], 270: ["X...X", "X...X", "X.X.X", "XX.XX", "X...X"],
    ]

    public init(theme: String = "realm") {
        for i in 0..<220 {
            stars.append(Star(az: Double(hash3(i, 1, 0)) / 4294967296 * 360, alt: Double(hash3(i, 2, 0)) / 4294967296, ph: Int(hash3(i, 3, 0) % 7), big: hash3(i, 4, 0) % 9 == 0))
        }
        setTheme(theme)
    }
    public func setTheme(_ t: String) { sky = art.sky(t); accent = art.accent(t) }
    public func resize(w: Int, h: Int) { self.w = max(40, w); self.h = max(40, h); out = Bitmap(w: self.w, h: self.h) }

    public func draw(heading: Double, scan: [ScanItem], now: Double) -> (Bitmap, Reading) {
        let tick = Int(now * 4), W = w, H = h, fov = ScannerRenderer.fov
        let hz = Int((Double(H) * 0.74).rounded()), cx = Double(W) / 2, ppd = Double(W) / fov
        let white = art.color("W"), red = art.color("R")
        for b in 0..<3 { out.fill(0, hz * b / 3, W, hz / 3 + 2, sky[b]) }
        for b in 1..<3 {
            let y = hz * b / 3
            var x = b & 1
            while x < W { out[x, y - 1] = sky[b]; x += 2 }
            x = 0
            while x < W { out[x, y - 2] = sky[b]; x += 4 }
        }
        for s in stars {
            let d = Geo.angDiff(heading, s.az)
            if abs(d) > fov / 2 + 2 || (tick + s.ph) % 7 == 0 { continue }
            let x = Int((cx + d * ppd).rounded()), y = Int((4 + s.alt * Double(hz - 14)).rounded())
            out[x, y] = sky[3]
            if s.big { out.fill(x - 1, y, 3, 1, sky[3]); out.fill(x, y - 1, 1, 3, sky[3]) }
        }
        // compass strip
        out.fill(0, 0, W, 11, Ink.mix(sky[0], Ink.rgb(0, 0, 0), 0.4))
        var a = (((heading - fov / 2) / 5).rounded(.up)) * 5
        while a <= heading + fov / 2 {
            let x = Int((cx + (a - heading) * ppd).rounded()), az = Int(Geo.norm360(a).rounded()) % 360
            out.fill(x, 0, 1, az % 15 == 0 ? 3 : 1, sky[3])
            if let g = ScannerRenderer.glyphs[az] {
                for (j, row) in g.enumerated() { for (i, ch) in row.enumerated() where ch == "X" { out[x - 2 + i, 4 + j] = az == 0 ? red : sky[3] } }
            }
            a += 5
        }
        // beams
        var reading = Reading()
        var md = 9.0
        for it in scan.sorted(by: { $0.sig < $1.sig }) {
            let d = Geo.angDiff(heading, it.brg)
            if abs(d) > fov / 2 { if d < 0 { reading.left += 1 } else { reading.right += 1 }; continue }
            if abs(d) < md { md = abs(d); reading.mid = it }
            let x = Int((cx + d * ppd).rounded()), top = Int((Double(hz) - 8 - it.sig * Double(hz - 30)).rounded())
            let bw = it.near ? 5 : it.sig > 0.6 ? 3 : 1
            if top < hz {
                for y in top..<hz {
                    let fade = Double(y - top) / Double(max(1, hz - top))
                    if !it.near && Double(hash3(y, tick, Int(it.brg)) & 7) > 2 + fade * 5 { continue }
                    out.fill(x - bw / 2, y, bw, 1, accent)
                }
                if it.near || it.sig > 0.6 {
                    var y = top
                    while y < hz { out[x, y] = white; y += it.near ? 1 : 2 }
                }
            }
            if it.kind != nil {
                let img = art.thing(kind: it.kind, shape: it.shape, rar: it.rar, seed: it.seed)
                out.blit(img, x - img.w / 2, top - img.h - 1 + (tick & 1))
            } else {
                let r = tick & 1 == 1 ? 2 : 1
                out.fill(x - r, top - 4, 2 * r + 1, 1, white); out.fill(x, top - 4 - r, 1, 2 * r + 1, white)
            }
            if it.near && tick & 1 == 1 { out.fill(x - 6, hz - 1, 13, 1, white) }
        }
        // horizon: a treeline that turns with you
        for x in 0..<W {
            let az = Int(floor((heading + (Double(x) - cx) / ppd) * 2))
            let hgt = 3 + Int(hash3(az >> 3, 9, 0) % 5) + Int(hash3(az, 8, 0) % 3) + (hash3(az >> 1, 7, 0) % 11 == 0 ? 5 : 0)
            out.fill(x, hz - hgt, 1, H - hz + hgt, sky[4])
        }
        // sights
        let mx = Int(cx.rounded())
        out.fill(mx, 12, 1, 4, sky[3])
        out.fill(mx - 8, hz + 4, 3, 1, sky[3]); out.fill(mx + 6, hz + 4, 3, 1, sky[3])
        out.fill(mx - 8, hz + 4, 1, 3, sky[3]); out.fill(mx + 8, hz + 4, 1, 3, sky[3])
        return (out, reading)
    }
}
