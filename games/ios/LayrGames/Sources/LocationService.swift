import CoreLocation
import Foundation

/// Where the phone is and which way it points.
final class LocationService: NSObject, ObservableObject, CLLocationManagerDelegate {
    private let manager = CLLocationManager()
    @Published private(set) var status: CLAuthorizationStatus = .notDetermined
    @Published private(set) var fix: CLLocation?
    private(set) var heading = 0.0
    private var hasCompass = false

    override init() {
        super.init()
        manager.delegate = self
        manager.desiredAccuracy = kCLLocationAccuracyBestForNavigation
        manager.activityType = .fitness
        manager.distanceFilter = kCLDistanceFilterNone
        manager.headingFilter = 2
        status = manager.authorizationStatus
    }

    var allowed: Bool { status == .authorizedWhenInUse || status == .authorizedAlways }
    var refused: Bool { status == .denied || status == .restricted }

    /// Ask for permission the first time; after that just start listening.
    func ask() {
        if manager.authorizationStatus == .notDetermined { manager.requestWhenInUseAuthorization() } else { start() }
    }
    func start() {
        guard allowed else { return }
        manager.startUpdatingLocation()
        if CLLocationManager.headingAvailable() { manager.startUpdatingHeading() }
    }
    func stop() {
        manager.stopUpdatingLocation()
        manager.stopUpdatingHeading()
    }
    /// During a game, keep following the player when the phone is locked or in a pocket.
    func inGame(_ on: Bool) {
        manager.pausesLocationUpdatesAutomatically = !on
        guard allowed else { return }
        manager.allowsBackgroundLocationUpdates = on
        manager.showsBackgroundLocationIndicator = on
    }

    func locationManagerDidChangeAuthorization(_ m: CLLocationManager) {
        status = m.authorizationStatus
        if allowed { start() }
    }
    func locationManager(_ m: CLLocationManager, didUpdateLocations all: [CLLocation]) {
        guard let l = all.last, l.horizontalAccuracy >= 0 else { return }
        fix = l
        // No compass reading yet: fall back to the direction of travel.
        if !hasCompass, l.course >= 0, l.speed > 0.7 { heading = l.course }
    }
    func locationManager(_ m: CLLocationManager, didUpdateHeading h: CLHeading) {
        guard h.headingAccuracy >= 0 else { return }
        heading = h.trueHeading >= 0 ? h.trueHeading : h.magneticHeading
        hasCompass = true
    }
    func locationManager(_ m: CLLocationManager, didFailWithError error: Error) {}
}
