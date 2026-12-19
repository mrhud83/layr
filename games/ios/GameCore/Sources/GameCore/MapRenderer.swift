import Foundation

/// What to draw on the map this frame.
public struct MapScene {
    public struct Player {
        public var pos: Pt
        public var heading: Double
        public var sprite: Bitmap
        public var ghost: Bool
        public var carrying: Int
        public init(pos: Pt, heading: Double, sprite: Bitmap, ghost: Bool = false, carrying: Int = -1) {
            self.pos = pos; self.heading = heading; self.sprite = sprite; self.ghost = ghost; self.carrying = carrying
        }
    }
    public struct Aim {
        public var brg: Double
        public var range: Double
        public var r: Double
        public init(brg: Double, range: Double, r: Double) { self.brg = brg; self.range = range; self.r = r }
    }
    public var field: Field?
    public var view: GameView?
    public var me: Player?
    public var reach: Double?          // the tag / bite circle around the player
    public var baseR: Double = 10
    public var aim: Aim?
    public var now: Double = 0         // seconds, for animation
    public var moving = false
    public init() {}
}

/// Draws the game map into a small bitmap that the screen scales up with hard pixels.
/// The ground is painted pixel by pixel from the terrain grid so the map can turn with the player;
/// everything else is a sprite standing on it.
public final class MapRenderer {
    public struct Camera {
        public var x = 0.0
        public var y = 0.0
        public var rot = 0.0           // compass direction at the top of the screen
        public var mpp = 0.6           // metres per pixel
        public var anchorY = 0.5       // where the camera point sits, top (0) to bottom (1)
    }
    public struct Blast { var x: Double; var y: Double; var r: Double; var t0: Double }

    public var cam = Camera()
    public var terrain: Terrain?
    public private(set) var w = 132
    public private(set) var h = 200
    public private(set) var theme = "realm"
    private var lut = [RGBA](repeating: 0, count: 6 * 8 * 2)
    private var cVoid: RGBA = 0, cLine: RGBA = 0, accent: RGBA = 0
    private var cWall: [RGBA] = [0, 0]
    private var blasts: [Blast] = []
    private var out = Bitmap(w: 132, h: 200)
    private let art = Art.shared

    public init(theme: String = "realm") { setTheme(theme) }

    public func setTheme(_ t: String) {
        theme = t
        let g = art.ground(t)
        guard g.count >= 8 else { return }
        for z in 0..<6 {
            for c in 0..<8 {
                for s in 0..<2 {
                    var col = g[c][s]
                    if z == 0 { col = Ink.shade(Ink.mix(col, Ink.hex("#30303c"), 0.45), 0.5) }
                    // A team's land keeps its terrain but is washed, and flecked, with the team's colour.
                    else if z >= 2 { col = Ink.mix(g[c][0], art.team(z - 2), s == 0 ? 0.24 : 0.62) }
                    lut[(z * 8 + c) * 2 + s] = col
                }
            }
        }
        cVoid = Ink.hex(t == "neon" ? "#07050f" : "#141021")
        cWall = [art.color("W"), art.color("K")]
        cLine = art.color("W")
        accent = art.accent(t)
    }
    public func resize(w: Int, h: Int) {
        self.w = max(40, w); self.h = max(40, h)
        out = Bitmap(w: self.w, h: self.h)
    }
    /// Show the whole field, north up.
    public func fit(_ f: Field, pad: Double = 1.15) {
        cam.x = 0; cam.y = 0; cam.rot = 0; cam.anchorY = 0.5
        cam.mpp = 2 * f.radius * pad / Double(min(w, h))
    }
    public func boom(_ b: Boom, now: Double) { blasts.append(Blast(x: b.x, y: b.y, r: b.r, t0: now)) }

    public func toScreen(_ p: Pt) -> (x: Int, y: Int) {
        let c = cos(cam.rot * .pi / 180), s = sin(cam.rot * .pi / 180)
        let rx = p.x - cam.x, ry = p.y - cam.y
        return (Int((Double(w) / 2 + (rx * c - ry * s) / cam.mpp).rounded()), Int((Double(h) * cam.anchorY - (rx * s + ry * c) / cam.mpp).rounded()))
    }
    /// From a spot on the picture (0...1 across, 0...1 down) to metres on the field.
    public func toWorld(u: Double, v: Double) -> Pt {
        let dx = u * Double(w) - Double(w) / 2, dy = Double(h) * cam.anchorY - v * Double(h)
        let c = cos(cam.rot * .pi / 180), s = sin(cam.rot * .pi / 180)
        return Pt(x: cam.x + (dx * c + dy * s) * cam.mpp, y: cam.y + (-dx * s + dy * c) * cam.mpp)
    }

    private func ground(_ now: Double) {
        guard let t = terrain else { out.fill(0, 0, w, h, cVoid); return }
        let c = cos(cam.rot * .pi / 180), s = sin(cam.rot * .pi / 180), mpp = cam.mpp
        let cx = Double(w) / 2, cy = Double(h) * cam.anchorY, n = t.n, inv = 1 / t.cell
        let wave: UInt8 = Int(now * 2) & 1 == 1 ? 1 : 0, dash = Int(now * 3.3)
        let W = w, H = h, cVoid = self.cVoid, cLine = self.cLine, wall0 = cWall[0], wall1 = cWall[1], camX = cam.x, camY = cam.y, x0 = t.x0, y0 = t.y0
        out.px.withUnsafeMutableBufferPointer { buf in
            t.kind.withUnsafeBufferPointer { kind in
                t.zone.withUnsafeBufferPointer { zone in
                    t.speck.withUnsafeBufferPointer { speck in
                        lut.withUnsafeBufferPointer { lut in
                            var o = 0
                            for py in 0..<H {
                                let dy = (cy - Double(py)) * mpp
                                for px in 0..<W {
                                    let dx = (Double(px) - cx) * mpp
                                    let fi = (camX + dx * c + dy * s - x0) * inv, fj = (camY - dx * s + dy * c - y0) * inv
                                    if fi < 0 || fj < 0 || fi >= Double(n) || fj >= Double(n) { buf[o] = cVoid; o += 1; continue }
                                    let i = Int(fi), j = Int(fj), k = j * n + i
                                    let z = zone[k]
                                    if z & 32 != 0 { buf[o] = (i + j) & 1 == 0 ? wall0 : wall1; o += 1; continue }
                                    if z & 16 != 0 && (i + j + dash) & 3 < 2 { buf[o] = cLine; o += 1; continue }
                                    let kd = kind[k]
                                    var sp = speck[k]
                                    if kd == 5 { sp ^= wave }
                                    buf[o] = lut[(Int(z & 7) * 8 + Int(kd)) * 2 + Int(sp)]
                                    o += 1
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    private func ring(_ p: Pt, _ rM: Double, _ col: RGBA, gap: Int = 2, phase: Int = 0) {
        let c = toScreen(p), r = rM / cam.mpp
        let steps = max(12, Int((2 * Double.pi * r / 1.4).rounded()))
        for i in 0..<steps {
            if gap > 1 && (i + phase) % gap != 0 { continue }
            let a = Double(i) / Double(steps) * 2 * .pi
            out[Int((Double(c.x) + cos(a) * r).rounded()), Int((Double(c.y) + sin(a) * r).rounded())] = col
        }
    }
    private func line(_ a: Pt, _ b: Pt, _ col: RGBA, gap: Int = 1) {
        var p = toScreen(a)
        let q = toScreen(b)
        let dx = abs(q.x - p.x), dy = -abs(q.y - p.y), sx = p.x < q.x ? 1 : -1, sy = p.y < q.y ? 1 : -1
        var err = dx + dy, i = 0
        for _ in 0..<2000 {
            if gap <= 1 || i % gap == 0 { out[p.x, p.y] = col }
            i += 1
            if p.x == q.x && p.y == q.y { break }
            let e2 = 2 * err
            if e2 >= dy { err += dy; p.x += sx }
            if e2 <= dx { err += dx; p.y += sy }
        }
    }

    public func draw(_ s: MapScene) -> Bitmap {
        let now = s.now
        ground(now)
        let tick = Int(now * 2.5)
        let K = art.color("K"), W = art.color("W"), R = art.color("R"), Y = art.color("Y"), O = art.color("O"), wgrey = art.color("w")
        var sprites: [(y: Int, img: Bitmap, x: Int, top: Int, alpha: Double)] = []
        func put(_ img: Bitmap, _ p: Pt, feet: Bool = true, lift: Int = 0, alpha: Double = 1) {
            let c = toScreen(p)
            if c.x < -20 || c.y < -24 || c.x > w + 20 || c.y > h + 24 { return }
            sprites.append((c.y, img, c.x - img.w / 2, (feet ? c.y - img.h + 2 : c.y - img.h / 2) - lift, alpha))
        }
        if let f = s.field, f.teams >= 2 {
            for (k, b) in f.bases.enumerated() {
                ring(b, s.baseR, art.team(k), gap: 2, phase: tick)
                put(art.sprite("base", team: k), b)
            }
            ring(f.jail.pt, f.jail.r, wgrey, gap: 3, phase: tick)
            put(art.sprite("jail"), f.jail.pt)
        }
        if let v = s.view {
            for m in v.marks { put(art.sprite(m.done ? "shrine_done" : "shrine"), Pt(x: m.x, y: m.y)) }
            for fc in v.fences {
                line(fc.a, fc.b, fc.mine ? accent : R)
                line(fc.a, fc.b, W, gap: 3 + (tick & 1))
                for e in [fc.a, fc.b] { let c = toScreen(e); out.fill(c.x - 1, c.y - 3, 3, 3, K); out[c.x, c.y - 2] = wgrey; out.fill(c.x, c.y - 1, 1, 3, K) }
            }
            if let a = v.me.fenceA { ring(a, 1.5, accent, gap: 1); line(a, v.me.pt, accent, gap: 2) }
            for d in v.decoys { put(art.sprite("decoy"), Pt(x: d.x, y: d.y), feet: false, lift: tick & 1) }
            for it in v.scan { if let x = it.x, let y = it.y { put(art.thing(kind: it.kind, shape: it.shape, rar: it.rar, seed: it.seed), Pt(x: x, y: y), feet: false, lift: (tick + Int(x)) & 1) } }
            for fl in v.flags {
                guard let x = fl.x, let y = fl.y, fl.state != "carried" else { continue }
                put(art.sprite(tick & 1 == 1 ? "flag" : "flag2", team: fl.team), Pt(x: x + 2.5 * cam.mpp, y: y), lift: fl.state == "home" ? 10 : 0)
            }
            let undead = v.mode == "zombie" && v.me.team == 1
            for m in v.mates {
                let img = art.character(look: m.look, cls: m.cls, team: v.mode == "zombie" ? nil : v.me.team, undead: undead)
                put(img, Pt(x: m.x, y: m.y), alpha: m.st == "active" ? 1 : 0.5)
                if m.carrying >= 0 { put(art.sprite("flag", team: m.carrying), Pt(x: m.x, y: m.y), lift: 12) }
            }
            for b in v.bombs {
                ring(Pt(x: b.x, y: b.y), b.r, b.mine ? Y : R, gap: 2, phase: tick)
                put(art.sprite("bomb"), Pt(x: b.x, y: b.y), feet: false, lift: Int(b.t * 2) & 1)
            }
            for p in v.pings {
                let c = toScreen(p)
                if tick & 1 == 1 { out.fill(c.x - 1, c.y - 1, 4, 4, K) }
                out.fill(c.x, c.y, 2, 2, R)
            }
        }
        sprites.sort { $0.y < $1.y }
        for sp in sprites { out.blit(sp.img, sp.x, sp.top, alpha: sp.alpha) }
        if let me = s.me {
            let c = toScreen(me.pos)
            if let reach = s.reach { ring(me.pos, reach, W, gap: 3, phase: tick) }
            // A small pointer showing which way the player faces.
            let hd = (me.heading - cam.rot) * .pi / 180
            let ax = Int((Double(c.x) + sin(hd) * 12).rounded()), ay = Int((Double(c.y) - 6 - cos(hd) * 12).rounded())
            out.fill(ax - 1, ay - 1, 3, 3, K); out[ax, ay] = W
            let bob = s.moving && tick & 1 == 1 ? 1 : 0
            out.blit(me.sprite, c.x - 8, c.y - 14 - bob, alpha: me.ghost ? 0.55 : 1)
            if me.carrying >= 0 { out.blit(art.sprite(tick & 1 == 1 ? "flag" : "flag2", team: me.carrying), c.x - 2, c.y - 26 - bob) }
            if let aim = s.aim {
                let at = Geo.move(me.pos, aim.brg, aim.range)
                line(me.pos, at, Y, gap: 3)
                ring(at, aim.r, Y, gap: 1)
                ring(at, 1.2, R, gap: 1)
            }
        }
        blasts.removeAll { now - $0.t0 > 0.9 }
        for b in blasts {
            let k = (now - b.t0) / 0.9, r = b.r * min(1, k * 1.6)
            ring(Pt(x: b.x, y: b.y), r, k < 0.5 ? W : O, gap: 1)
            ring(Pt(x: b.x, y: b.y), r * 0.6, Y, gap: 2, phase: tick)
        }
        return out
    }
}
