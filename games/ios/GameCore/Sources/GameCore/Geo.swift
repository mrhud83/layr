import Foundation

/// A point on the field, in metres east (x) and north (y) of the field's origin.
public struct Pt: Codable, Equatable {
    public var x: Double
    public var y: Double
    public init(x: Double, y: Double) { self.x = x; self.y = y }
    public static let zero = Pt(x: 0, y: 0)
}

public struct LatLng: Codable, Equatable {
    public var lat: Double
    public var lng: Double
    public init(lat: Double, lng: Double) { self.lat = lat; self.lng = lng }
}

/// Flat-earth helpers. The same sums as games/rules/src/geo.js, so the app and the rules agree.
public enum Geo {
    static let R = 6_371_000.0
    static let d2r = Double.pi / 180

    public static func toLocal(_ o: LatLng, _ p: LatLng) -> Pt {
        Pt(x: (p.lng - o.lng) * d2r * R * cos(o.lat * d2r), y: (p.lat - o.lat) * d2r * R)
    }
    public static func toLatLng(_ o: LatLng, _ p: Pt) -> LatLng {
        LatLng(lat: o.lat + p.y / R / d2r, lng: o.lng + p.x / (R * cos(o.lat * d2r)) / d2r)
    }
    public static func dist(_ a: Pt, _ b: Pt) -> Double { hypot(a.x - b.x, a.y - b.y) }
    /// Compass bearing from a to b: degrees clockwise from north.
    public static func bearing(_ a: Pt, _ b: Pt) -> Double {
        let d = atan2(b.x - a.x, b.y - a.y) / d2r
        return (d + 360).truncatingRemainder(dividingBy: 360)
    }
    public static func move(_ p: Pt, _ brg: Double, _ d: Double) -> Pt {
        let r = brg * d2r
        return Pt(x: p.x + sin(r) * d, y: p.y + cos(r) * d)
    }
    /// Signed smallest turn from heading a to heading b, in -180..180.
    public static func angDiff(_ a: Double, _ b: Double) -> Double {
        var d = (b - a).truncatingRemainder(dividingBy: 360)
        if d > 180 { d -= 360 }
        if d < -180 { d += 360 }
        return d
    }
    public static func norm360(_ a: Double) -> Double {
        let d = a.truncatingRemainder(dividingBy: 360)
        return d < 0 ? d + 360 : d
    }
    public static func inPoly(_ p: Pt, _ poly: [Pt]) -> Bool {
        var inside = false
        var j = poly.count - 1
        for i in 0..<poly.count {
            let a = poly[i], b = poly[j]
            if (a.y > p.y) != (b.y > p.y), p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x { inside.toggle() }
            j = i
        }
        return inside
    }
    public static func distToSeg(_ p: Pt, _ a: Pt, _ b: Pt) -> Double {
        let dx = b.x - a.x, dy = b.y - a.y
        let l2 = dx * dx + dy * dy
        var t = l2 > 0 ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2 : 0
        t = max(0, min(1, t))
        return hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy))
    }
    public static func distToPoly(_ p: Pt, _ poly: [Pt]) -> Double {
        var m = Double.infinity
        var j = poly.count - 1
        for i in 0..<poly.count { m = min(m, distToSeg(p, poly[i], poly[j])); j = i }
        return m
    }
}

/// Small repeatable random helpers (the look of the ground and of spirits never changes between runs).
public struct Mulberry {
    var a: UInt32
    public init(_ seed: UInt32) { a = seed }
    public mutating func next() -> Double {
        a = a &+ 0x6d2b79f5
        var t = a
        t = (t ^ (t >> 15)) &* (t | 1)
        t ^= t &+ ((t ^ (t >> 7)) &* (t | 61))
        return Double(t ^ (t >> 14)) / 4294967296
    }
}

@inline(__always)
public func hash3(_ a: Int, _ b: Int, _ c: Int) -> UInt32 {
    var h: UInt32 = 2166136261
    for v in [a, b, c] {
        h ^= UInt32(truncatingIfNeeded: v)
        h = h &* 16777619
        h ^= h >> 13
        h = h &* 0x5bd1e995
        h ^= h >> 15
    }
    return h
}
