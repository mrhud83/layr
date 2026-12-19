import Foundation

/// The ground under the game: a grid of terrain kinds plus, for games with a field,
/// which territory each square belongs to.
/// Kinds: 0 grass, 1 rough grass, 2 path, 3 road, 4 building, 5 water, 6 trees, 7 open ground.
/// Zones: 0 outside the field, 1 no-man's-land, 2...5 a team's land, +16 on a border line, +32 on the boundary.
public struct Terrain {
    public let cell: Double
    public let n: Int
    public let x0: Double
    public let y0: Double
    public let size: Double
    public var kind: [UInt8]
    public var zone: [UInt8]
    public var speck: [UInt8]

    static func noise(_ x: Double, _ y: Double, _ s: Double, _ seed: Int) -> Double {
        let fx = x / s, fy = y / s
        let ix = Int(floor(fx)), iy = Int(floor(fy))
        let tx = fx - Double(ix), ty = fy - Double(iy)
        func v(_ i: Int, _ j: Int) -> Double { Double(hash3(i, j, seed)) / 4294967296 }
        let sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty)
        return (v(ix, iy) * (1 - sx) + v(ix + 1, iy) * sx) * (1 - sy) + (v(ix, iy + 1) * (1 - sx) + v(ix + 1, iy + 1) * sx) * sy
    }

    /// Made-up countryside, the same every time for the same place.
    public init(centre: Pt, size: Double, field: Field?) {
        cell = size <= 300 ? 1.5 : size <= 700 ? 2.5 : 4
        n = Int((size / cell).rounded(.up))
        x0 = centre.x - size / 2
        y0 = centre.y - size / 2
        self.size = size
        kind = [UInt8](repeating: 0, count: n * n)
        zone = [UInt8](repeating: 1, count: n * n)
        speck = [UInt8](repeating: 0, count: n * n)
        for j in 0..<n {
            for i in 0..<n {
                let x = x0 + (Double(i) + 0.5) * cell, y = y0 + (Double(j) + 0.5) * cell
                // World-anchored so the ground does not change when the grid is rebuilt around a walker.
                let wi = Int(floor(x / cell)), wj = Int(floor(y / cell))
                let a = Terrain.noise(x, y, 38, 11), b = Terrain.noise(x, y, 9, 23), p = abs(Terrain.noise(x, y, 60, 31) - 0.5)
                kind[j * n + i] = p < 0.018 ? 2 : (a > 0.68 && b > 0.42) ? 6 : a < 0.3 ? 1 : b > 0.8 ? 7 : 0
                speck[j * n + i] = (hash3(wi, wj, 5) & 7) < 2 ? 1 : 0
                guard let f = field else { continue }
                let pt = Pt(x: x, y: y)
                let inside = f.contains(pt)
                var z: UInt8 = inside ? (f.teams >= 2 ? UInt8(2 + f.sector(pt)) : 1) : 0
                if f.edgeDist(pt) < max(1.2, cell) { z |= 32 }
                else if inside && f.teams >= 2 && f.borderDist(pt) < max(1, cell * 0.75) { z |= 16 }
                zone[j * n + i] = z
            }
        }
    }

    public func covers(_ p: Pt, margin: Double) -> Bool {
        p.x - margin >= x0 && p.y - margin >= y0 && p.x + margin <= x0 + size && p.y + margin <= y0 + size
    }
}
