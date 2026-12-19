import Foundation

/// Small painted scenes for the menus: one label per game, and the app's icon.
public enum Poster {
    public static let labelW = 56
    public static let labelH = 36

    private static func ground(_ b: inout Bitmap, theme: String, y0: Int, seed: Int, tint: ((Int) -> RGBA?)? = nil) {
        let art = Art.shared, g = art.ground(theme)
        guard g.count >= 8 else { return }
        for y in y0..<b.h {
            for x in 0..<b.w {
                let n = hash3(x, y, seed)
                let kind = (hash3(x / 5, y / 4, seed + 3) % 9 == 0) ? 1 : 0
                var c = g[kind][(n & 7) < 2 ? 1 : 0]
                if let t = tint?(x) { c = Ink.mix(c, t, (n & 7) < 2 ? 0.6 : 0.25) }
                b[x, y] = c
            }
        }
    }
    private static func sky(_ b: inout Bitmap, theme: String, to y1: Int, seed: Int, moon: Bool) {
        let s = Art.shared.sky(theme)
        for y in 0..<y1 {
            let band = min(2, y * 3 / max(1, y1))
            for x in 0..<b.w { b[x, y] = s[band] }
        }
        var r = Mulberry(UInt32(seed))
        for _ in 0..<14 { b[Int(r.next() * Double(b.w)), Int(r.next() * Double(max(1, y1 - 3)))] = s[3] }
        if moon {
            let mx = b.w - 13, my = 4
            for j in 0..<7 { for i in 0..<7 where hypot(Double(i) - 3, Double(j) - 3) < 3.6 { b[mx + i, my + j] = s[3] } }
            b[mx + 4, my + 2] = Ink.shade(s[3], 0.8); b[mx + 2, my + 4] = Ink.shade(s[3], 0.8)
        }
        // A ragged treeline where sky meets ground.
        for x in 0..<b.w {
            let hgt = 1 + Int(hash3(x / 2, 7, seed) % 3)
            for j in 0..<hgt { b[x, y1 - 1 - j] = s[4] }
        }
    }
    private static func stand(_ b: inout Bitmap, _ s: Bitmap, x: Int, feet: Int) { b.blit(s, x - s.w / 2, feet - s.h + 1) }

    /// The picture on a game's cartridge.
    public static func label(_ mode: String) -> Bitmap {
        let art = Art.shared
        var b = Bitmap(w: labelW, h: labelH, fill: art.color("K"))
        switch mode {
        case "zombie":
            sky(&b, theme: "waste", to: 15, seed: 21, moon: true)
            ground(&b, theme: "waste", y0: 15, seed: 22)
            stand(&b, art.sprite("crate"), x: 9, feet: 31)
            stand(&b, art.character(look: Look(skin: 2, hair: 3, hairC: 4, fit: 2), cls: "scout", team: nil), x: 20, feet: 32)
            stand(&b, art.character(look: Look(skin: 0, hair: 0, hairC: 0, fit: 3), cls: "guard", team: nil, undead: true), x: 38, feet: 27)
            stand(&b, art.character(look: Look(skin: 1, hair: 2, hairC: 1, fit: 5), cls: "striker", team: nil, undead: true), x: 47, feet: 33)
            stand(&b, art.character(look: Look(skin: 3, hair: 4, hairC: 2, fit: 1), cls: "shadow", team: nil, undead: true), x: 52, feet: 24)
        case "wander":
            sky(&b, theme: "realm", to: 20, seed: 31, moon: false)
            ground(&b, theme: "realm", y0: 20, seed: 32)
            stand(&b, art.sprite("shrine"), x: 12, feet: 30)
            stand(&b, art.spirit(seed: 1049, rar: 3), x: 30, feet: 15)
            stand(&b, art.sprite("gem", rar: 4), x: 44, feet: 31)
            stand(&b, art.character(look: Look(skin: 1, hair: 1, hairC: 3, fit: 4), cls: "scout", team: nil), x: 30, feet: 34)
        default:
            let mid = labelW / 2
            ground(&b, theme: "realm", y0: 0, seed: 11) { x in x == mid || x == mid - 1 ? art.color("W") : art.team(x < mid ? 0 : 1) }
            stand(&b, art.sprite("base", team: 0), x: 9, feet: 20)
            stand(&b, art.sprite("base", team: 1), x: 47, feet: 20)
            stand(&b, art.sprite("flag", team: 0), x: 9, feet: 12)
            stand(&b, art.character(look: Look(skin: 0, hair: 2, hairC: 2, fit: 0), cls: "guard", team: 0), x: 18, feet: 33)
            var runner = art.character(look: Look(skin: 3, hair: 1, hairC: 0, fit: 2), cls: "scout", team: 0)
            runner.blit(art.sprite("flag", team: 1), 4, -8)
            stand(&b, art.sprite("flag2", team: 1), x: 36, feet: 20)
            stand(&b, runner, x: 31, feet: 34)
            stand(&b, art.character(look: Look(skin: 2, hair: 4, hairC: 5, fit: 1), cls: "striker", team: 1), x: 46, feet: 34)
        }
        return b
    }

    /// The app icon, 32 pixels square: a flag planted where two lands meet, under a night sky.
    public static func icon() -> Bitmap {
        let art = Art.shared
        var b = Bitmap(w: 32, h: 32, fill: art.color("K"))
        let s = art.sky("realm")
        for y in 0..<17 { for x in 0..<32 { b[x, y] = s[min(2, y / 6)] } }
        var r = Mulberry(77)
        for _ in 0..<12 { b[Int(r.next() * 32), Int(r.next() * 13)] = s[3] }
        for y in 17..<32 {
            for x in 0..<32 {
                let n = hash3(x, y, 5) & 7
                let t = art.team(x + (y - 17) / 2 < 20 ? 0 : 1)
                b[x, y] = n < 2 ? Ink.shade(t, 0.8) : t
            }
        }
        for x in 0..<32 { b[x, 17] = art.color("K") }
        let flag = art.sprite("flag", team: 3).scaled(1)
        var big = Bitmap(w: 32, h: 32)
        for j in 0..<16 { for i in 0..<16 { big.fill(i * 2, j * 2, 2, 2, flag[i, j]) } }
        b.blit(big, 0, -4)
        return b
    }
}
