import XCTest
@testable import LayrCore

final class GeoMathTests: XCTestCase {
    let origin = GeoCoordinate(latitude: 38.7, longitude: -77.08)

    func testDistanceOfOneDegreeLatitude() {
        let a = GeoCoordinate(latitude: 0, longitude: 0)
        let b = GeoCoordinate(latitude: 1, longitude: 0)
        XCTAssertEqual(GeoMath.distance(a, b), 111_195, accuracy: 10)
    }

    func testDistanceIsZeroForSamePoint() {
        XCTAssertEqual(GeoMath.distance(origin, origin), 0, accuracy: 1e-9)
    }

    func testBearingCardinalDirections() {
        let north = GeoMath.destination(from: origin, meters: 100, bearingDegrees: 0)
        let east = GeoMath.destination(from: origin, meters: 100, bearingDegrees: 90)
        let south = GeoMath.destination(from: origin, meters: 100, bearingDegrees: 180)
        let west = GeoMath.destination(from: origin, meters: 100, bearingDegrees: 270)
        XCTAssertEqual(GeoMath.bearing(from: origin, to: north), 0, accuracy: 0.01)
        XCTAssertEqual(GeoMath.bearing(from: origin, to: east), 90, accuracy: 0.01)
        XCTAssertEqual(GeoMath.bearing(from: origin, to: south), 180, accuracy: 0.01)
        XCTAssertEqual(GeoMath.bearing(from: origin, to: west), 270, accuracy: 0.01)
    }

    func testDestinationRoundTripsDistance() {
        for bearing in stride(from: 0.0, to: 360, by: 37) {
            let p = GeoMath.destination(from: origin, meters: 250, bearingDegrees: bearing)
            XCTAssertEqual(GeoMath.distance(origin, p), 250, accuracy: 0.01)
        }
    }

    func testLocalOffsetRoundTrip() {
        let offset = LocalOffset(east: 120.5, north: -43.25)
        let p = GeoMath.coordinate(at: offset, from: origin)
        let back = GeoMath.offset(of: p, from: origin)
        XCTAssertEqual(back.east, offset.east, accuracy: 0.001)
        XCTAssertEqual(back.north, offset.north, accuracy: 0.001)
        XCTAssertEqual(GeoMath.distance(origin, p), hypot(offset.east, offset.north), accuracy: 0.05)
    }

    func testAngularDifferenceWrapsAround() {
        XCTAssertEqual(GeoMath.angularDifference(350, 10), 20, accuracy: 1e-9)
        XCTAssertEqual(GeoMath.angularDifference(10, 350), 20, accuracy: 1e-9)
        XCTAssertEqual(GeoMath.angularDifference(0, 180), 180, accuracy: 1e-9)
        XCTAssertEqual(GeoMath.angularDifference(-90, 270), 0, accuracy: 1e-9)
    }
}
