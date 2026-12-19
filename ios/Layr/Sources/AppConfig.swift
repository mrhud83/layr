import Foundation
import CoreLocation
import LayrCore

enum AppConfig {
    /// The ARCore API key from Secrets.xcconfig, passed through Info.plist at build time.
    static var arCoreAPIKey: String? {
        guard let key = Bundle.main.object(forInfoDictionaryKey: "ARCoreAPIKey") as? String else { return nil }
        let trimmed = key.trimmingCharacters(in: .whitespacesAndNewlines)
        if trimmed.isEmpty || trimmed.hasPrefix("$(") || trimmed == "paste-your-key-here" { return nil }
        return trimmed
    }
}

enum ExperienceLibrary {
    /// The five-stop loop that ships in the app and moves to wherever you are.
    static let testWalk: Experience? = load("test-walk")

    static func load(_ name: String) -> Experience? {
        guard let url = Bundle.main.url(forResource: name, withExtension: "json"),
              let data = try? Data(contentsOf: url) else { return nil }
        return try? Experience.decode(from: data)
    }
}

extension GeoCoordinate {
    var clCoordinate: CLLocationCoordinate2D {
        CLLocationCoordinate2D(latitude: latitude, longitude: longitude)
    }

    init(_ c: CLLocationCoordinate2D) {
        self.init(latitude: c.latitude, longitude: c.longitude)
    }
}

extension Stop {
    var levelName: String {
        switch level {
        case 1: return "Location media"
        case 2: return "Interactive discovery"
        case 3: return "Play"
        case 4: return "Spatial immersion"
        default: return "Level \(level)"
        }
    }
}
