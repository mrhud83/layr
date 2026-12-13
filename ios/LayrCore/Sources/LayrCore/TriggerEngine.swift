import Foundation

/// One position reading from GPS, the Geospatial API, or a simulated walk.
public struct LocationFix: Hashable, Sendable {
    public var coordinate: GeoCoordinate
    /// Estimated horizontal error, meters (68% confidence, like Core Location).
    public var horizontalAccuracy: Double
    /// Direction the visitor faces, degrees from true north, if known.
    public var heading: Double?
    /// Estimated heading error in degrees, if known.
    public var headingAccuracy: Double?
    public var timestamp: Date

    public init(coordinate: GeoCoordinate, horizontalAccuracy: Double, heading: Double? = nil,
                headingAccuracy: Double? = nil, timestamp: Date) {
        self.coordinate = coordinate
        self.horizontalAccuracy = horizontalAccuracy
        self.heading = heading
        self.headingAccuracy = headingAccuracy
        self.timestamp = timestamp
    }
}

public enum TriggerEvent: Hashable, Sendable {
    case entered(stopID: String)
    case exited(stopID: String)
}

/// Decides when stops fire, from a stream of location fixes.
///
/// The core rule is accuracy-aware: a stop counts as in range when
/// `distance - horizontalAccuracy <= radius`, so a fuzzy fix that could be inside the circle still
/// counts. Fixes worse than `maxAccuracy` are ignored entirely, so a 60 m fix can't fire a 15 m stop.
/// Leaving needs `distance > radius + exitBuffer`, which stops a stop flickering on and off at its edge.
public struct TriggerEngine: Sendable {
    public struct Configuration: Hashable, Sendable {
        /// Fixes with worse accuracy than this are ignored, unless a stop sets its own limit.
        public var defaultMaxAccuracy: Double
        /// At most this many stops fire on a single fix. Keeps clustered stops from piling up.
        public var maxSimultaneousEntries: Int

        public init(defaultMaxAccuracy: Double = 25, maxSimultaneousEntries: Int = 1) {
            self.defaultMaxAccuracy = defaultMaxAccuracy
            self.maxSimultaneousEntries = maxSimultaneousEntries
        }
    }

    public private(set) var experience: Experience
    public var configuration: Configuration

    /// Stops the visitor is currently inside (after they fired).
    public private(set) var activeStops: Set<String> = []
    /// Stops that have fired at least once.
    public private(set) var visitedStops: Set<String> = []
    /// When the visitor first came in range of a stop that is waiting out its dwell time.
    private var dwellStart: [String: Date] = [:]

    public var calendar: Calendar = .current

    public init(experience: Experience, configuration: Configuration = Configuration()) {
        self.experience = experience
        self.configuration = configuration
    }

    public mutating func reset() {
        activeStops = []
        visitedStops = []
        dwellStart = [:]
    }

    /// The first stop, in list order, that has not fired yet. Nil when all are visited.
    public var nextStop: Stop? {
        experience.stops.first { !visitedStops.contains($0.id) }
    }

    /// Feed one fix; get back what happened, exits first.
    public mutating func process(_ fix: LocationFix) -> [TriggerEvent] {
        var events: [TriggerEvent] = []

        // Exits. Use the plain distance: we only say someone left once we're fairly sure.
        for id in activeStops.sorted() {
            guard let stop = experience.stop(id: id) else { continue }
            let d = GeoMath.distance(fix.coordinate, stop.location)
            if d > stop.trigger.radius + stop.trigger.exitBuffer {
                activeStops.remove(id)
                events.append(.exited(stopID: id))
            }
        }

        // Entries, nearest stop first.
        var candidates: [(stop: Stop, distance: Double)] = []
        for (index, stop) in experience.stops.enumerated() where !activeStops.contains(stop.id) {
            let d = GeoMath.distance(fix.coordinate, stop.location)
            guard isEligible(stop, index: index, fix: fix, distance: d) else {
                dwellStart[stop.id] = nil
                continue
            }
            if stop.trigger.dwellSeconds > 0 {
                let start = dwellStart[stop.id] ?? fix.timestamp
                dwellStart[stop.id] = start
                guard fix.timestamp.timeIntervalSince(start) >= stop.trigger.dwellSeconds else { continue }
            }
            candidates.append((stop, d))
        }

        for candidate in candidates.sorted(by: { $0.distance < $1.distance }).prefix(configuration.maxSimultaneousEntries) {
            let id = candidate.stop.id
            activeStops.insert(id)
            visitedStops.insert(id)
            dwellStart[id] = nil
            events.append(.entered(stopID: id))
        }
        return events
    }

    /// Whether a stop could fire on this fix, ignoring dwell time.
    func isEligible(_ stop: Stop, index: Int, fix: LocationFix, distance: Double) -> Bool {
        let t = stop.trigger
        if !t.repeats && visitedStops.contains(stop.id) { return false }

        let maxAccuracy = t.maxAccuracy ?? configuration.defaultMaxAccuracy
        guard fix.horizontalAccuracy >= 0, fix.horizontalAccuracy <= maxAccuracy else { return false }
        guard distance - fix.horizontalAccuracy <= t.radius else { return false }

        if let after = t.after, !visitedStops.contains(after) { return false }
        if experience.progression == .ordered, index > 0,
           !visitedStops.contains(experience.stops[index - 1].id) { return false }
        if let window = t.activeHours, !window.contains(fix.timestamp, calendar: calendar) { return false }

        if let facing = t.facing {
            guard let heading = fix.heading else { return false }
            let slack = fix.headingAccuracy.map { min($0, 30) } ?? 0
            if GeoMath.angularDifference(heading, facing) > t.facingTolerance + slack { return false }
        }
        return true
    }
}
