import XCTest
@testable import LayrCore

final class ExperienceTests: XCTestCase {
    let json = """
    {
      "formatVersion": 1,
      "id": "demo",
      "title": "Demo walk",
      "origin": { "latitude": 38.7, "longitude": -77.08 },
      "progression": "ordered",
      "stops": [
        {
          "id": "gate",
          "title": "The gate",
          "location": { "latitude": 38.7001, "longitude": -77.0801 },
          "trigger": { "radius": 12 },
          "level": 1,
          "content": [
            { "type": "text", "title": "Welcome", "body": "Start here." },
            { "type": "audio", "asset": "gate.m4a" }
          ]
        },
        {
          "id": "lawn",
          "title": "The lawn",
          "location": { "latitude": 38.7005, "longitude": -77.0805 },
          "trigger": { "radius": 20, "dwellSeconds": 3, "facing": 270, "after": "gate" },
          "level": 4,
          "content": [
            { "type": "thenNow", "thenAsset": "lawn-1790.jpg", "year": "1790" },
            { "type": "model", "asset": "marker.usdz",
              "placement": { "coordinate": { "latitude": 38.7006, "longitude": -77.0806 },
                             "heightAboveGround": 0, "heading": 90 } }
          ]
        }
      ]
    }
    """

    func testDecodesWithDefaults() throws {
        let e = try Experience.decode(from: Data(json.utf8))
        XCTAssertEqual(e.stops.count, 2)
        XCTAssertEqual(e.progression, .ordered)
        XCTAssertEqual(e.stops[0].trigger.radius, 12)
        XCTAssertEqual(e.stops[0].trigger.exitBuffer, 5, "default")
        XCTAssertEqual(e.stops[0].trigger.repeats, false, "default")
        XCTAssertEqual(e.stops[1].trigger.facing, 270)
        XCTAssertEqual(e.stops[1].trigger.after, "gate")
        XCTAssertEqual(e.stops[0].content[1], .audio(asset: "gate.m4a", title: nil, transcript: nil))
        XCTAssertTrue(e.validationErrors().isEmpty, "\(e.validationErrors())")
    }

    func testRoundTripsThroughJSON() throws {
        let e = try Experience.decode(from: Data(json.utf8))
        let again = try Experience.decode(from: try e.encoded())
        XCTAssertEqual(e, again)
    }

    func testRejectsUnknownContentType() {
        let bad = json.replacingOccurrences(of: "\"type\": \"text\"", with: "\"type\": \"hologram\"")
        XCTAssertThrowsError(try Experience.decode(from: Data(bad.utf8)))
    }

    func testValidationCatchesProblems() {
        let e = Experience(id: "x", title: "X", origin: Fixtures.origin, stops: [
            Stop(id: "a", title: "A", location: Fixtures.origin, trigger: Trigger(radius: 0), content: []),
            Stop(id: "a", title: "A2", location: GeoCoordinate(latitude: 120, longitude: 0),
                 trigger: Trigger(radius: 10, after: "missing"), content: [.text(title: nil, body: "hi")]),
        ])
        let errors = e.validationErrors().joined(separator: "\n")
        XCTAssertTrue(errors.contains("Duplicate stop id"))
        XCTAssertTrue(errors.contains("radius above zero"))
        XCTAssertTrue(errors.contains("invalid location"))
        XCTAssertTrue(errors.contains("unknown stop"))
        XCTAssertTrue(errors.contains("no content"))
    }

    func testRelocationKeepsDistancesAndBearings() throws {
        let e = try Experience.decode(from: Data(json.utf8))
        let home = GeoCoordinate(latitude: 38.78, longitude: -77.18)
        let moved = e.relocated(to: home)
        XCTAssertEqual(moved.origin, home)
        let before = GeoMath.distance(e.stops[0].location, e.stops[1].location)
        let after = GeoMath.distance(moved.stops[0].location, moved.stops[1].location)
        XCTAssertEqual(before, after, accuracy: 0.05)
        XCTAssertEqual(GeoMath.bearing(from: e.stops[0].location, to: e.stops[1].location),
                       GeoMath.bearing(from: moved.stops[0].location, to: moved.stops[1].location), accuracy: 0.1)
        guard case let .model(_, placement?, _) = moved.stops[1].content[1] else { return XCTFail("model moved") }
        XCTAssertEqual(GeoMath.distance(placement.coordinate, moved.stops[1].location),
                       GeoMath.distance(GeoCoordinate(latitude: 38.7006, longitude: -77.0806), e.stops[1].location),
                       accuracy: 0.05)
    }
}
