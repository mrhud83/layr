import Foundation

/// A small, seeded random generator, so simulated walks are the same every run.
public struct SeededGenerator: RandomNumberGenerator, Sendable {
    private var state: UInt64

    public init(seed: UInt64) { state = seed == 0 ? 0x9E3779B97F4A7C15 : seed }

    public mutating func next() -> UInt64 {
        // SplitMix64
        state &+= 0x9E3779B97F4A7C15
        var z = state
        z = (z ^ (z >> 30)) &* 0xBF58476D1CE4E5B9
        z = (z ^ (z >> 27)) &* 0x94D049BB133111EB
        return z ^ (z >> 31)
    }
}

/// Produces location fixes along a route at walking pace, with GPS-like noise,
/// so the walk can be tested at a desk.
public struct SimulatedWalk: Sendable {
    public var route: [GeoCoordinate]
    /// Meters per second. 1.3 is an easy stroll.
    public var speed: Double
    /// Reported accuracy of each fix, meters.
    public var reportedAccuracy: Double
    /// Standard deviation of the position error added to each fix, meters. 0 means perfect fixes.
    public var noise: Double
    public var seed: UInt64

    public init(route: [GeoCoordinate], speed: Double = 1.3, reportedAccuracy: Double = 5,
                noise: Double = 2, seed: UInt64 = 1) {
        self.route = route
        self.speed = speed
        self.reportedAccuracy = reportedAccuracy
        self.noise = noise
        self.seed = seed
    }

    /// A route through every stop in order, starting `leadIn` meters before the first one.
    public init(through experience: Experience, leadIn: Double = 40, speed: Double = 1.3,
                reportedAccuracy: Double = 5, noise: Double = 2, seed: UInt64 = 1) {
        var points = experience.stops.map(\.location)
        if let first = points.first {
            let start = points.count > 1
                ? GeoMath.destination(from: first, meters: leadIn,
                                      bearingDegrees: GeoMath.bearing(from: points[1], to: first))
                : GeoMath.destination(from: first, meters: leadIn, bearingDegrees: 180)
            points.insert(start, at: 0)
        }
        self.init(route: points, speed: speed, reportedAccuracy: reportedAccuracy, noise: noise, seed: seed)
    }

    /// Total route length, meters.
    public var length: Double {
        zip(route, route.dropFirst()).reduce(0) { $0 + GeoMath.distance($1.0, $1.1) }
    }

    public var duration: TimeInterval { speed > 0 ? length / speed : 0 }

    /// The exact (noise-free) position after walking `meters` along the route.
    public func position(atDistance meters: Double) -> GeoCoordinate? {
        guard var previous = route.first else { return nil }
        var remaining = max(0, meters)
        for next in route.dropFirst() {
            let leg = GeoMath.distance(previous, next)
            if remaining <= leg {
                return leg == 0 ? next
                    : GeoMath.destination(from: previous, meters: remaining,
                                          bearingDegrees: GeoMath.bearing(from: previous, to: next))
            }
            remaining -= leg
            previous = next
        }
        return previous
    }

    /// Direction of travel after walking `meters`.
    public func heading(atDistance meters: Double) -> Double? {
        guard route.count > 1 else { return nil }
        var remaining = max(0, meters)
        for (a, b) in zip(route, route.dropFirst()) {
            let leg = GeoMath.distance(a, b)
            if remaining <= leg, leg > 0 { return GeoMath.bearing(from: a, to: b) }
            remaining -= leg
        }
        let last = route.count - 1
        return GeoMath.bearing(from: route[last - 1], to: route[last])
    }

    /// Fixes every `interval` seconds from start to finish.
    public func fixes(every interval: TimeInterval = 1, startingAt start: Date = Date(timeIntervalSince1970: 0)) -> [LocationFix] {
        guard interval > 0, !route.isEmpty else { return [] }
        var rng = SeededGenerator(seed: seed)
        var result: [LocationFix] = []
        var t: TimeInterval = 0
        let total = length
        while true {
            let raw = t * speed
            let walked = min(raw, total)
            if let fix = noisyFix(atDistance: walked, time: start.addingTimeInterval(t), rng: &rng) {
                result.append(fix)
            }
            if raw >= total - 1e-6 || speed <= 0 { break }
            t += interval
        }
        return result
    }

    /// One fix at a given distance along the route, with noise drawn from `rng`.
    public func noisyFix<G: RandomNumberGenerator>(atDistance meters: Double, time: Date, rng: inout G) -> LocationFix? {
        guard let exact = position(atDistance: meters) else { return nil }
        var point = exact
        if noise > 0 {
            // Box-Muller for a normally distributed error distance, random direction.
            let u1 = Double.random(in: Double.ulpOfOne..<1, using: &rng)
            let u2 = Double.random(in: 0..<1, using: &rng)
            let magnitude = abs(sqrt(-2 * log(u1)) * cos(2 * .pi * u2)) * noise
            let direction = Double.random(in: 0..<360, using: &rng)
            point = GeoMath.destination(from: exact, meters: magnitude, bearingDegrees: direction)
        }
        return LocationFix(coordinate: point, horizontalAccuracy: reportedAccuracy,
                           heading: heading(atDistance: meters), headingAccuracy: 10, timestamp: time)
    }
}
