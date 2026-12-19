import XCTest
@testable import LayrCore

final class TriggerEngineTests: XCTestCase {
    typealias F = Fixtures

    func testEntersWhenInsideRadius() {
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0)]))
        XCTAssertEqual(engine.process(F.fix(east: 50, north: 0)), [])
        XCTAssertEqual(engine.process(F.fix(east: 10, north: 0)), [.entered(stopID: "a")])
        XCTAssertEqual(engine.visitedStops, ["a"])
    }

    func testAccuracyAwareRuleCountsFuzzyFixThatCouldBeInside() {
        // 18 m away, 15 m radius, 5 m accuracy: 18 - 5 = 13 <= 15, so it fires.
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0)]))
        XCTAssertEqual(engine.process(F.fix(east: 18, north: 0, accuracy: 5)), [.entered(stopID: "a")])
    }

    func testFixTooFarEvenWithAccuracyDoesNotFire() {
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0)]))
        XCTAssertEqual(engine.process(F.fix(east: 25, north: 0, accuracy: 5)), [])
    }

    func testIgnoresFixesWorseThanMaxAccuracy() {
        // A 60 m fix "could" be anywhere; it must not fire a 15 m stop.
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0)]))
        XCTAssertEqual(engine.process(F.fix(east: 30, north: 0, accuracy: 60)), [])
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0, accuracy: 60)), [])
    }

    func testStopCanSetItsOwnAccuracyLimit() {
        let strict = Trigger(radius: 5, maxAccuracy: 2)
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0, trigger: strict)]))
        XCTAssertEqual(engine.process(F.fix(east: 1, north: 0, accuracy: 4)), [])
        XCTAssertEqual(engine.process(F.fix(east: 1, north: 0, accuracy: 1.5)), [.entered(stopID: "a")])
    }

    func testExitNeedsBufferSoEdgeDoesNotFlicker() {
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0)]))
        _ = engine.process(F.fix(east: 10, north: 0))
        XCTAssertEqual(engine.process(F.fix(east: 17, north: 0)), [], "inside radius + buffer")
        XCTAssertEqual(engine.process(F.fix(east: 19, north: 0)), [], "still inside 15 + 5")
        XCTAssertEqual(engine.process(F.fix(east: 21, north: 0)), [.exited(stopID: "a")])
        XCTAssertTrue(engine.activeStops.isEmpty)
    }

    func testNonRepeatingStopFiresOnce() {
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0)]))
        _ = engine.process(F.fix(east: 0, north: 0))
        _ = engine.process(F.fix(east: 100, north: 0))
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0)), [])
    }

    func testRepeatingStopFiresAgain() {
        let t = Trigger(radius: 15, repeats: true)
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0, trigger: t)]))
        _ = engine.process(F.fix(east: 0, north: 0))
        _ = engine.process(F.fix(east: 100, north: 0))
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0)), [.entered(stopID: "a")])
    }

    func testDwellTimeDelaysFiring() {
        let t = Trigger(radius: 15, dwellSeconds: 5)
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0, trigger: t)]))
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0, at: 0)), [])
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0, at: 3)), [])
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0, at: 5)), [.entered(stopID: "a")])
    }

    func testDwellResetsWhenVisitorLeaves() {
        let t = Trigger(radius: 15, dwellSeconds: 5)
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0, trigger: t)]))
        _ = engine.process(F.fix(east: 0, north: 0, at: 0))
        _ = engine.process(F.fix(east: 80, north: 0, at: 3))
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0, at: 6)), [])
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0, at: 11)), [.entered(stopID: "a")])
    }

    func testAfterWaitsForPrerequisite() {
        let b = F.stop("b", east: 100, north: 0, trigger: Trigger(radius: 15, after: "a"))
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0), b]))
        XCTAssertEqual(engine.process(F.fix(east: 100, north: 0)), [])
        _ = engine.process(F.fix(east: 0, north: 0))
        XCTAssertEqual(engine.process(F.fix(east: 100, north: 0)), [.exited(stopID: "a"), .entered(stopID: "b")])
    }

    func testOrderedProgressionSkipsAheadStops() {
        let stops = [F.stop("a", east: 0, north: 0), F.stop("b", east: 100, north: 0), F.stop("c", east: 200, north: 0)]
        var engine = TriggerEngine(experience: F.experience(stops, progression: .ordered))
        XCTAssertEqual(engine.process(F.fix(east: 200, north: 0)), [], "c can't fire before a and b")
        _ = engine.process(F.fix(east: 0, north: 0))
        XCTAssertEqual(engine.process(F.fix(east: 200, north: 0)), [.exited(stopID: "a")])
        XCTAssertEqual(engine.nextStop?.id, "b")
    }

    func testFacingRequiresHeading() {
        let t = Trigger(radius: 15, facing: 90, facingTolerance: 30)
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0, trigger: t)]))
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0)), [], "no heading")
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0, heading: 180)), [], "facing south")
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0, heading: 100)), [.entered(stopID: "a")])
    }

    func testClusteredStopsFireNearestFirstOneAtATime() {
        let stops = [F.stop("far", east: 8, north: 0), F.stop("near", east: 2, north: 0)]
        var engine = TriggerEngine(experience: F.experience(stops))
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0)), [.entered(stopID: "near")])
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0)), [.entered(stopID: "far")])
    }

    func testActiveHours() {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(identifier: "UTC")!
        let t = Trigger(radius: 15, activeHours: TimeWindow(start: "09:00", end: "17:00"))
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0, trigger: t)]))
        engine.calendar = calendar
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0, at: 8 * 3600)), [], "08:00 UTC")
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0, at: 10 * 3600)), [.entered(stopID: "a")])
    }

    func testTimeWindowCrossingMidnight() {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(identifier: "UTC")!
        let w = TimeWindow(start: "22:00", end: "02:00")
        XCTAssertTrue(w.contains(Date(timeIntervalSince1970: 23 * 3600), calendar: calendar))
        XCTAssertTrue(w.contains(Date(timeIntervalSince1970: 1 * 3600), calendar: calendar))
        XCTAssertFalse(w.contains(Date(timeIntervalSince1970: 12 * 3600), calendar: calendar))
    }

    func testResetClearsState() {
        var engine = TriggerEngine(experience: F.experience([F.stop("a", east: 0, north: 0)]))
        _ = engine.process(F.fix(east: 0, north: 0))
        engine.reset()
        XCTAssertTrue(engine.visitedStops.isEmpty)
        XCTAssertEqual(engine.process(F.fix(east: 0, north: 0)), [.entered(stopID: "a")])
    }
}
