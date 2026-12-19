import Foundation

/// A point on Earth in WGS84 degrees. Kept free of CoreLocation so the core logic
/// can be tested anywhere `swift test` runs.
public struct GeoCoordinate: Codable, Hashable, Sendable {
    public var latitude: Double
    public var longitude: Double

    public init(latitude: Double, longitude: Double) {
        self.latitude = latitude
        self.longitude = longitude
    }

    public var isValid: Bool {
        (-90...90).contains(latitude) && (-180...180).contains(longitude)
    }
}

/// An offset in meters on a local flat plane: east and north of some origin.
public struct LocalOffset: Codable, Hashable, Sendable {
    public var east: Double
    public var north: Double

    public init(east: Double, north: Double) {
        self.east = east
        self.north = north
    }
}

public enum GeoMath {
    /// Mean Earth radius in meters (IUGG).
    public static let earthRadius: Double = 6_371_008.8

    static func rad(_ deg: Double) -> Double { deg * .pi / 180 }
    static func deg(_ rad: Double) -> Double { rad * 180 / .pi }

    /// Great-circle distance in meters (haversine).
    public static func distance(_ a: GeoCoordinate, _ b: GeoCoordinate) -> Double {
        let lat1 = rad(a.latitude), lat2 = rad(b.latitude)
        let dLat = lat2 - lat1
        let dLon = rad(b.longitude - a.longitude)
        let h = sin(dLat / 2) * sin(dLat / 2) + cos(lat1) * cos(lat2) * sin(dLon / 2) * sin(dLon / 2)
        return 2 * earthRadius * asin(min(1, sqrt(h)))
    }

    /// Initial bearing from `a` to `b`, degrees clockwise from true north, in [0, 360).
    public static func bearing(from a: GeoCoordinate, to b: GeoCoordinate) -> Double {
        let lat1 = rad(a.latitude), lat2 = rad(b.latitude)
        let dLon = rad(b.longitude - a.longitude)
        let y = sin(dLon) * cos(lat2)
        let x = cos(lat1) * sin(lat2) - sin(lat1) * cos(lat2) * cos(dLon)
        return normalizedDegrees(deg(atan2(y, x)))
    }

    /// The point reached by travelling `meters` from `start` along `bearingDegrees`.
    public static func destination(from start: GeoCoordinate, meters: Double, bearingDegrees: Double) -> GeoCoordinate {
        let delta = meters / earthRadius
        let theta = rad(bearingDegrees)
        let lat1 = rad(start.latitude), lon1 = rad(start.longitude)
        let lat2 = asin(sin(lat1) * cos(delta) + cos(lat1) * sin(delta) * cos(theta))
        let lon2 = lon1 + atan2(sin(theta) * sin(delta) * cos(lat1), cos(delta) - sin(lat1) * sin(lat2))
        return GeoCoordinate(latitude: deg(lat2), longitude: normalizedLongitude(deg(lon2)))
    }

    /// Local east/north offset of `point` from `origin`. Accurate to centimeters over a few kilometers.
    public static func offset(of point: GeoCoordinate, from origin: GeoCoordinate) -> LocalOffset {
        let north = rad(point.latitude - origin.latitude) * earthRadius
        let east = rad(point.longitude - origin.longitude) * earthRadius * cos(rad(origin.latitude))
        return LocalOffset(east: east, north: north)
    }

    /// The coordinate at a local east/north offset from `origin`. Inverse of `offset(of:from:)`.
    public static func coordinate(at offset: LocalOffset, from origin: GeoCoordinate) -> GeoCoordinate {
        let lat = origin.latitude + deg(offset.north / earthRadius)
        let lon = origin.longitude + deg(offset.east / (earthRadius * cos(rad(origin.latitude))))
        return GeoCoordinate(latitude: lat, longitude: normalizedLongitude(lon))
    }

    /// Smallest absolute difference between two headings, in [0, 180].
    public static func angularDifference(_ a: Double, _ b: Double) -> Double {
        let d = abs(normalizedDegrees(a) - normalizedDegrees(b))
        return d > 180 ? 360 - d : d
    }

    public static func normalizedDegrees(_ d: Double) -> Double {
        let r = d.truncatingRemainder(dividingBy: 360)
        return r < 0 ? r + 360 : r
    }

    static func normalizedLongitude(_ lon: Double) -> Double {
        var l = lon
        while l > 180 { l -= 360 }
        while l < -180 { l += 360 }
        return l
    }
}
