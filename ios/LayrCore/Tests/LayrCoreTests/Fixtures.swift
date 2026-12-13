import Foundation
@testable import LayrCore

enum Fixtures {
    static let origin = GeoCoordinate(latitude: 38.7, longitude: -77.08)

    static func at(east: Double, north: Double) -> GeoCoordinate {
        GeoMath.coordinate(at: LocalOffset(east: east, north: north), from: origin)
    }

    static func stop(_ id: String, east: Double, north: Double, trigger: Trigger = Trigger()) -> Stop {
        Stop(id: id, title: id.capitalized, location: at(east: east, north: north), trigger: trigger,
             content: [.text(title: id, body: "About \(id).")])
    }

    static func fix(east: Double, north: Double, accuracy: Double = 5, heading: Double? = nil,
                    at seconds: TimeInterval = 0) -> LocationFix {
        LocationFix(coordinate: at(east: east, north: north), horizontalAccuracy: accuracy,
                    heading: heading, timestamp: Date(timeIntervalSince1970: seconds))
    }

    static func experience(_ stops: [Stop], progression: Experience.Progression = .free) -> Experience {
        Experience(id: "test", title: "Test", origin: origin, progression: progression, stops: stops)
    }
}
