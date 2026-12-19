import Combine
import CoreLocation
import LayrCore

/// Live GPS and compass readings as `LocationFix` values.
final class LocationService: NSObject, ObservableObject, CLLocationManagerDelegate {
    @Published private(set) var latest: LocationFix?
    @Published private(set) var authorization: CLAuthorizationStatus

    private let manager = CLLocationManager()
    private var heading: Double?
    private var headingAccuracy: Double?

    override init() {
        authorization = manager.authorizationStatus
        super.init()
        manager.delegate = self
        manager.desiredAccuracy = kCLLocationAccuracyBest
        manager.activityType = .fitness
        manager.distanceFilter = kCLDistanceFilterNone
        manager.headingFilter = 5
    }

    func start() {
        if manager.authorizationStatus == .notDetermined {
            manager.requestWhenInUseAuthorization()
        }
        manager.startUpdatingLocation()
        if CLLocationManager.headingAvailable() {
            manager.startUpdatingHeading()
        }
    }

    func stop() {
        manager.stopUpdatingLocation()
        manager.stopUpdatingHeading()
    }

    var isDenied: Bool {
        authorization == .denied || authorization == .restricted
    }

    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        let status = manager.authorizationStatus
        DispatchQueue.main.async { self.authorization = status }
    }

    func locationManager(_ manager: CLLocationManager, didUpdateHeading newHeading: CLHeading) {
        let value = newHeading.trueHeading >= 0 ? newHeading.trueHeading : newHeading.magneticHeading
        let accuracy = newHeading.headingAccuracy >= 0 ? newHeading.headingAccuracy : nil
        DispatchQueue.main.async {
            self.heading = value
            self.headingAccuracy = accuracy
        }
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard let location = locations.last, location.horizontalAccuracy >= 0 else { return }
        let coordinate = GeoCoordinate(location.coordinate)
        let accuracy = location.horizontalAccuracy
        let course = location.course >= 0 ? location.course : nil
        let timestamp = location.timestamp
        DispatchQueue.main.async {
            self.latest = LocationFix(coordinate: coordinate, horizontalAccuracy: accuracy,
                                      heading: self.heading ?? course,
                                      headingAccuracy: self.heading != nil ? self.headingAccuracy : nil,
                                      timestamp: timestamp)
        }
    }

    func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        // Transient errors (like no fix yet indoors) are normal; the UI shows "waiting for GPS".
    }
}
