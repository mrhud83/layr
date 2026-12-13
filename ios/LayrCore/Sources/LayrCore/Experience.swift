import Foundation

/// A Layr experience: a set of places in the real world, each with a trigger and content.
/// This is the format the authoring studio will write and the app reads. Version 1.
public struct Experience: Codable, Hashable, Sendable, Identifiable {
    public static let currentFormatVersion = 1

    public var formatVersion: Int
    public var id: String
    public var title: String
    public var summary: String?
    /// Reference point for the experience. Used to move a test walk to wherever you are.
    public var origin: GeoCoordinate
    /// Suggested order of stops, if the experience is a guided walk.
    public var progression: Progression
    public var stops: [Stop]

    public init(formatVersion: Int = Experience.currentFormatVersion, id: String, title: String,
                summary: String? = nil, origin: GeoCoordinate, progression: Progression = .free,
                stops: [Stop]) {
        self.formatVersion = formatVersion
        self.id = id
        self.title = title
        self.summary = summary
        self.origin = origin
        self.progression = progression
        self.stops = stops
    }

    public enum Progression: String, Codable, Hashable, Sendable {
        /// Any stop can fire in any order.
        case free
        /// Each stop fires only after the previous one in `stops` has been visited.
        case ordered
    }

    public func stop(id: String) -> Stop? { stops.first { $0.id == id } }

    /// The same experience with every place moved so `origin` sits at `newOrigin`,
    /// keeping all distances and directions between places. Used for the at-home test walk.
    public func relocated(to newOrigin: GeoCoordinate) -> Experience {
        var copy = self
        copy.origin = newOrigin
        copy.stops = stops.map { stop in
            var s = stop
            s.location = GeoMath.coordinate(at: GeoMath.offset(of: stop.location, from: origin), from: newOrigin)
            s.content = stop.content.map { $0.relocated(from: origin, to: newOrigin) }
            return s
        }
        return copy
    }

    /// Problems that would stop the experience from working. Empty means it is valid.
    public func validationErrors() -> [String] {
        var errors: [String] = []
        if formatVersion > Experience.currentFormatVersion {
            errors.append("Format version \(formatVersion) is newer than this app supports (\(Experience.currentFormatVersion)).")
        }
        if stops.isEmpty { errors.append("The experience has no stops.") }
        var seen = Set<String>()
        for stop in stops {
            if !seen.insert(stop.id).inserted { errors.append("Duplicate stop id \"\(stop.id)\".") }
            if !stop.location.isValid { errors.append("Stop \"\(stop.id)\" has an invalid location.") }
            if stop.trigger.radius <= 0 { errors.append("Stop \"\(stop.id)\" needs a radius above zero.") }
            if let after = stop.trigger.after, self.stop(id: after) == nil {
                errors.append("Stop \"\(stop.id)\" waits for unknown stop \"\(after)\".")
            }
            if stop.content.isEmpty { errors.append("Stop \"\(stop.id)\" has no content.") }
        }
        return errors
    }
}

/// One place in an experience.
public struct Stop: Codable, Hashable, Sendable, Identifiable {
    public var id: String
    public var title: String
    public var location: GeoCoordinate
    public var trigger: Trigger
    /// Immersion level, 1 to 4: location media, interactive discovery, play, spatial immersion.
    public var level: Int
    public var content: [ContentBlock]

    public init(id: String, title: String, location: GeoCoordinate, trigger: Trigger = Trigger(),
                level: Int = 1, content: [ContentBlock]) {
        self.id = id
        self.title = title
        self.location = location
        self.trigger = trigger
        self.level = level
        self.content = content
    }
}

/// When a stop fires.
public struct Trigger: Codable, Hashable, Sendable {
    /// Fire when the visitor is (probably) within this many meters of the stop.
    public var radius: Double
    /// Extra meters beyond `radius` before the visitor counts as having left. Stops flicker otherwise.
    public var exitBuffer: Double
    /// Seconds the visitor must stay in range before the stop fires. 0 fires at once.
    public var dwellSeconds: Double
    /// Ignore location fixes worse than this (meters). Nil uses the engine default.
    public var maxAccuracy: Double?
    /// Optional: only fire when the visitor faces this way (degrees from true north).
    public var facing: Double?
    /// How far off `facing` still counts, in degrees.
    public var facingTolerance: Double
    /// Optional: only fire after this stop has been visited.
    public var after: String?
    /// Optional: only fire during this local time window ("HH:mm").
    public var activeHours: TimeWindow?
    /// Fire again on later visits, or only the first time.
    public var repeats: Bool

    public init(radius: Double = 15, exitBuffer: Double = 5, dwellSeconds: Double = 0,
                maxAccuracy: Double? = nil, facing: Double? = nil, facingTolerance: Double = 45,
                after: String? = nil, activeHours: TimeWindow? = nil, repeats: Bool = false) {
        self.radius = radius
        self.exitBuffer = exitBuffer
        self.dwellSeconds = dwellSeconds
        self.maxAccuracy = maxAccuracy
        self.facing = facing
        self.facingTolerance = facingTolerance
        self.after = after
        self.activeHours = activeHours
        self.repeats = repeats
    }

    // Every field but `radius` is optional in JSON, so hand-written experiences stay short.
    enum CodingKeys: String, CodingKey {
        case radius, exitBuffer, dwellSeconds, maxAccuracy, facing, facingTolerance, after, activeHours, repeats
    }

    public init(from decoder: Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        let d = Trigger()
        radius = try c.decode(Double.self, forKey: .radius)
        exitBuffer = try c.decodeIfPresent(Double.self, forKey: .exitBuffer) ?? d.exitBuffer
        dwellSeconds = try c.decodeIfPresent(Double.self, forKey: .dwellSeconds) ?? d.dwellSeconds
        maxAccuracy = try c.decodeIfPresent(Double.self, forKey: .maxAccuracy)
        facing = try c.decodeIfPresent(Double.self, forKey: .facing)
        facingTolerance = try c.decodeIfPresent(Double.self, forKey: .facingTolerance) ?? d.facingTolerance
        after = try c.decodeIfPresent(String.self, forKey: .after)
        activeHours = try c.decodeIfPresent(TimeWindow.self, forKey: .activeHours)
        repeats = try c.decodeIfPresent(Bool.self, forKey: .repeats) ?? d.repeats
    }
}

/// A daily time window in the visitor's local time, such as 09:00 to 17:00. May cross midnight.
public struct TimeWindow: Codable, Hashable, Sendable {
    public var start: String
    public var end: String

    public init(start: String, end: String) {
        self.start = start
        self.end = end
    }

    static func minutes(_ hhmm: String) -> Int? {
        let parts = hhmm.split(separator: ":")
        guard parts.count == 2, let h = Int(parts[0]), let m = Int(parts[1]),
              (0..<24).contains(h), (0..<60).contains(m) else { return nil }
        return h * 60 + m
    }

    public func contains(_ date: Date, calendar: Calendar = .current) -> Bool {
        guard let s = TimeWindow.minutes(start), let e = TimeWindow.minutes(end) else { return true }
        let comps = calendar.dateComponents([.hour, .minute], from: date)
        let now = (comps.hour ?? 0) * 60 + (comps.minute ?? 0)
        return s <= e ? (now >= s && now < e) : (now >= s || now < e)
    }
}

/// A piece of content shown when a stop fires. Rendered by presentation templates in the app.
public enum ContentBlock: Codable, Hashable, Sendable {
    case text(title: String?, body: String)
    case photo(asset: String, caption: String?, credit: String?)
    case audio(asset: String, title: String?, transcript: String?)
    case video(asset: String, caption: String?)
    /// A then-and-now comparison: a historic image to line up with today's view.
    case thenNow(thenAsset: String, caption: String?, year: String?)
    /// A 3D model placed in the world. `placement` nil means float in front of the visitor.
    case model(asset: String, placement: Placement?, scale: Double?)

    enum CodingKeys: String, CodingKey {
        case type, title, body, asset, caption, credit, transcript, thenAsset, year, placement, scale
    }

    enum Kind: String, Codable {
        case text, photo, audio, video, thenNow, model
    }

    public init(from decoder: Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        switch try c.decode(Kind.self, forKey: .type) {
        case .text:
            self = .text(title: try c.decodeIfPresent(String.self, forKey: .title),
                         body: try c.decode(String.self, forKey: .body))
        case .photo:
            self = .photo(asset: try c.decode(String.self, forKey: .asset),
                          caption: try c.decodeIfPresent(String.self, forKey: .caption),
                          credit: try c.decodeIfPresent(String.self, forKey: .credit))
        case .audio:
            self = .audio(asset: try c.decode(String.self, forKey: .asset),
                          title: try c.decodeIfPresent(String.self, forKey: .title),
                          transcript: try c.decodeIfPresent(String.self, forKey: .transcript))
        case .video:
            self = .video(asset: try c.decode(String.self, forKey: .asset),
                          caption: try c.decodeIfPresent(String.self, forKey: .caption))
        case .thenNow:
            self = .thenNow(thenAsset: try c.decode(String.self, forKey: .thenAsset),
                            caption: try c.decodeIfPresent(String.self, forKey: .caption),
                            year: try c.decodeIfPresent(String.self, forKey: .year))
        case .model:
            self = .model(asset: try c.decode(String.self, forKey: .asset),
                          placement: try c.decodeIfPresent(Placement.self, forKey: .placement),
                          scale: try c.decodeIfPresent(Double.self, forKey: .scale))
        }
    }

    public func encode(to encoder: Encoder) throws {
        var c = encoder.container(keyedBy: CodingKeys.self)
        switch self {
        case let .text(title, body):
            try c.encode(Kind.text, forKey: .type)
            try c.encodeIfPresent(title, forKey: .title)
            try c.encode(body, forKey: .body)
        case let .photo(asset, caption, credit):
            try c.encode(Kind.photo, forKey: .type)
            try c.encode(asset, forKey: .asset)
            try c.encodeIfPresent(caption, forKey: .caption)
            try c.encodeIfPresent(credit, forKey: .credit)
        case let .audio(asset, title, transcript):
            try c.encode(Kind.audio, forKey: .type)
            try c.encode(asset, forKey: .asset)
            try c.encodeIfPresent(title, forKey: .title)
            try c.encodeIfPresent(transcript, forKey: .transcript)
        case let .video(asset, caption):
            try c.encode(Kind.video, forKey: .type)
            try c.encode(asset, forKey: .asset)
            try c.encodeIfPresent(caption, forKey: .caption)
        case let .thenNow(thenAsset, caption, year):
            try c.encode(Kind.thenNow, forKey: .type)
            try c.encode(thenAsset, forKey: .thenAsset)
            try c.encodeIfPresent(caption, forKey: .caption)
            try c.encodeIfPresent(year, forKey: .year)
        case let .model(asset, placement, scale):
            try c.encode(Kind.model, forKey: .type)
            try c.encode(asset, forKey: .asset)
            try c.encodeIfPresent(placement, forKey: .placement)
            try c.encodeIfPresent(scale, forKey: .scale)
        }
    }

    func relocated(from oldOrigin: GeoCoordinate, to newOrigin: GeoCoordinate) -> ContentBlock {
        guard case let .model(asset, placement?, scale) = self else { return self }
        var p = placement
        p.coordinate = GeoMath.coordinate(at: GeoMath.offset(of: placement.coordinate, from: oldOrigin), from: newOrigin)
        return .model(asset: asset, placement: p, scale: scale)
    }
}

/// Where a 3D model sits in the world.
public struct Placement: Codable, Hashable, Sendable {
    public var coordinate: GeoCoordinate
    /// Height above the ground (terrain) in meters.
    public var heightAboveGround: Double
    /// Which way the model's front faces, degrees from true north.
    public var heading: Double

    public init(coordinate: GeoCoordinate, heightAboveGround: Double = 0, heading: Double = 0) {
        self.coordinate = coordinate
        self.heightAboveGround = heightAboveGround
        self.heading = heading
    }
}

public extension Experience {
    static func decode(from data: Data) throws -> Experience {
        try JSONDecoder().decode(Experience.self, from: data)
    }

    func encoded() throws -> Data {
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
        return try encoder.encode(self)
    }
}
