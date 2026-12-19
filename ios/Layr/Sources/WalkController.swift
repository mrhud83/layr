import Combine
import CoreLocation
import Foundation
import LayrCore

/// Runs a walk: takes fixes from live GPS or a simulated walk, feeds the trigger engine,
/// and tells the screen which stop to show.
final class WalkController: ObservableObject {
    enum Source: String, CaseIterable, Identifiable {
        case simulated = "Simulated"
        case live = "Live GPS"
        var id: String { rawValue }
    }

    @Published private(set) var experience: Experience
    @Published private(set) var position: LocationFix?
    @Published private(set) var visited: Set<String> = []
    @Published private(set) var log: [String] = []
    @Published var presentedStop: Stop?
    @Published private(set) var isPlaying = false
    @Published private(set) var progress: Double = 0
    /// How many times faster than walking pace the simulation runs.
    @Published var speedMultiplier: Double = 4
    @Published var source: Source = .simulated {
        didSet { sourceChanged(from: oldValue) }
    }
    @Published private(set) var isRelocated = false
    @Published private(set) var hasLiveFix = false
    @Published private(set) var locationDenied = false

    let location = LocationService()

    private let base: Experience
    private var engine: TriggerEngine
    private var walk: SimulatedWalk
    private var walkedMeters = 0.0
    private var rng = SeededGenerator(seed: 1)
    private var timer: Timer?
    private var liveSubscription: AnyCancellable?
    private var firstFixSubscription: AnyCancellable?
    private let tick: TimeInterval = 0.25

    init(experience: Experience) {
        base = experience
        self.experience = experience
        engine = TriggerEngine(experience: experience)
        walk = SimulatedWalk(through: experience, noise: 2, seed: 1)
        location.$latest.map { $0 != nil }.assign(to: &$hasLiveFix)
        location.$authorization.map { $0 == .denied || $0 == .restricted }.assign(to: &$locationDenied)
    }

    deinit {
        timer?.invalidate()
        location.stop()
    }

    // MARK: Setup

    /// Start GPS so the walk can be moved to where you are. Moves it once, on the first good fix.
    func onAppear() {
        location.start()
        firstFixSubscription = location.$latest
            .compactMap { $0 }
            .filter { $0.horizontalAccuracy <= 100 }
            .first()
            .sink { [weak self] fix in
                guard let self, !self.isRelocated else { return }
                self.moveWalk(to: fix.coordinate)
            }
    }

    func onDisappear() {
        pause()
        location.stop()
    }

    /// Move every stop so the walk starts where you are standing.
    func moveWalkHere() {
        guard let fix = location.latest else { return }
        moveWalk(to: fix.coordinate)
    }

    private func moveWalk(to coordinate: GeoCoordinate) {
        experience = base.relocated(to: coordinate)
        isRelocated = true
        restart()
        note("Moved the walk to your location.")
    }

    // MARK: Controls

    func restart() {
        pause()
        engine = TriggerEngine(experience: experience)
        walk = SimulatedWalk(through: experience, noise: 2, seed: 1)
        rng = SeededGenerator(seed: 1)
        walkedMeters = 0
        progress = 0
        visited = []
        presentedStop = nil
        position = source == .simulated ? walk.noisyFix(atDistance: 0, time: Date(), rng: &rng) : location.latest
    }

    func togglePlay() {
        isPlaying ? pause() : play()
    }

    func play() {
        guard source == .simulated else { return }
        if walkedMeters >= walk.length { restart() }
        isPlaying = true
        timer?.invalidate()
        timer = Timer.scheduledTimer(withTimeInterval: tick, repeats: true) { [weak self] _ in
            self?.step()
        }
    }

    func pause() {
        isPlaying = false
        timer?.invalidate()
        timer = nil
    }

    private func step() {
        walkedMeters = min(walk.length, walkedMeters + walk.speed * tick * speedMultiplier)
        progress = walk.length > 0 ? walkedMeters / walk.length : 1
        if let fix = walk.noisyFix(atDistance: walkedMeters, time: Date(), rng: &rng) {
            handle(fix)
        }
        if walkedMeters >= walk.length {
            pause()
            note("Simulated walk finished.")
        }
    }

    private func sourceChanged(from old: Source) {
        guard source != old else { return }
        pause()
        restart()
        switch source {
        case .simulated:
            liveSubscription = nil
        case .live:
            liveSubscription = location.$latest
                .compactMap { $0 }
                .sink { [weak self] fix in self?.handle(fix) }
        }
    }

    // MARK: Triggers

    private func handle(_ fix: LocationFix) {
        position = fix
        for event in engine.process(fix) {
            switch event {
            case let .entered(id):
                guard let stop = experience.stop(id: id) else { continue }
                note("Entered \(stop.title)")
                presentedStop = stop
            case let .exited(id):
                note("Left \(experience.stop(id: id)?.title ?? id)")
            }
        }
        visited = engine.visitedStops
    }

    var nextStop: Stop? { engine.nextStop }

    var distanceToNextStop: Double? {
        guard let next = nextStop, let position else { return nil }
        return GeoMath.distance(position.coordinate, next.location)
    }

    private func note(_ line: String) {
        let time = Date().formatted(date: .omitted, time: .standard)
        log.insert("\(time)  \(line)", at: 0)
        if log.count > 30 { log.removeLast() }
    }
}
