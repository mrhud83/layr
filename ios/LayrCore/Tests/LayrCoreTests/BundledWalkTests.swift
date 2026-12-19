import XCTest
@testable import LayrCore

/// Checks the test walk that ships inside the app, so a broken edit fails the build checks.
final class BundledWalkTests: XCTestCase {
    func loadTestWalk() throws -> Experience {
        let url = URL(fileURLWithPath: #filePath)
            .deletingLastPathComponent()   // LayrCoreTests
            .deletingLastPathComponent()   // Tests
            .deletingLastPathComponent()   // LayrCore
            .deletingLastPathComponent()   // ios
            .appendingPathComponent("Layr/Resources/test-walk.json")
        return try Experience.decode(from: Data(contentsOf: url))
    }

    func testBundledWalkIsValid() throws {
        let walk = try loadTestWalk()
        XCTAssertEqual(walk.validationErrors(), [])
    }

    func testSimulatedWalkFiresEveryStopWhereverItIsMoved() throws {
        let base = try loadTestWalk()
        for home in [GeoCoordinate(latitude: 38.77, longitude: -77.18),
                     GeoCoordinate(latitude: 51.5, longitude: -0.12),
                     GeoCoordinate(latitude: -33.86, longitude: 151.2)] {
            let walk = base.relocated(to: home)
            var engine = TriggerEngine(experience: walk)
            var entered: [String] = []
            for fix in SimulatedWalk(through: walk, seed: 11).fixes() {
                for case let .entered(id) in engine.process(fix) { entered.append(id) }
            }
            XCTAssertEqual(entered, walk.stops.map(\.id), "at \(home)")
        }
    }
}
