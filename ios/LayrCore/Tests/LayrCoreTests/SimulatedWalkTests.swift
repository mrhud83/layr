import XCTest
@testable import LayrCore

final class SimulatedWalkTests: XCTestCase {
    typealias F = Fixtures

    func testSameSeedGivesSameFixes() {
        let route = [F.at(east: 0, north: 0), F.at(east: 100, north: 0)]
        let a = SimulatedWalk(route: route, seed: 7).fixes()
        let b = SimulatedWalk(route: route, seed: 7).fixes()
        XCTAssertEqual(a, b)
    }

    func testNoiseFreeWalkFollowsRouteAtSpeed() {
        let route = [F.at(east: 0, north: 0), F.at(east: 100, north: 0), F.at(east: 100, north: 50)]
        let walk = SimulatedWalk(route: route, speed: 2, noise: 0)
        XCTAssertEqual(walk.length, 150, accuracy: 0.05)
        XCTAssertEqual(walk.duration, 75, accuracy: 0.05)
        let mid = walk.position(atDistance: 125)!
        let offset = GeoMath.offset(of: mid, from: F.origin)
        XCTAssertEqual(offset.east, 100, accuracy: 0.05)
        XCTAssertEqual(offset.north, 25, accuracy: 0.05)
        XCTAssertEqual(walk.heading(atDistance: 50)!, 90, accuracy: 0.1)
        XCTAssertEqual(walk.heading(atDistance: 125)!, 0, accuracy: 0.1)
        let fixes = walk.fixes(every: 1)
        XCTAssertEqual(fixes.count, 76)
        XCTAssertEqual(GeoMath.distance(fixes.last!.coordinate, route.last!), 0, accuracy: 0.05)
    }

    func testNoiseStaysPlausible() {
        let route = [F.at(east: 0, north: 0), F.at(east: 200, north: 0)]
        let walk = SimulatedWalk(route: route, speed: 1, noise: 2, seed: 3)
        let errors = walk.fixes().map { fix -> Double in
            let offset = GeoMath.offset(of: fix.coordinate, from: F.origin)
            return abs(offset.north)
        }
        XCTAssertLessThan(errors.max()!, 12, "2 m noise should almost never be 6 sigma off")
        XCTAssertGreaterThan(errors.reduce(0, +) / Double(errors.count), 0.3, "noise is actually applied")
    }

    func testFullWalkFiresEveryStopInOrder() {
        let stops = [F.stop("a", east: 0, north: 0), F.stop("b", east: 80, north: 0),
                     F.stop("c", east: 80, north: 80), F.stop("d", east: 0, north: 80)]
        let experience = F.experience(stops, progression: .ordered)
        var engine = TriggerEngine(experience: experience)
        let walk = SimulatedWalk(through: experience, seed: 42)
        var entered: [String] = []
        for fix in walk.fixes() {
            for case let .entered(id) in engine.process(fix) { entered.append(id) }
        }
        XCTAssertEqual(entered, ["a", "b", "c", "d"])
    }
}
