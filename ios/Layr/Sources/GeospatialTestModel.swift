import ARCore
import ARKit
import CoreLocation
import Foundation
import RealityKit
import simd
import LayrCore

/// Phase 0 positioning test: localize with Google's ARCore Geospatial API (VPS) and pin a marker
/// to an exact spot. The exit test is that a saved marker comes back within about 1 m of the same
/// physical spot after the app is closed and reopened.
final class GeospatialTestModel: NSObject, ObservableObject, CLLocationManagerDelegate {
    enum Stage: Equatable {
        case notStarted
        case needsKey
        case needsLocationPermission
        case unsupported(String)
        case localizing
        case tracking
        case failed(String)
    }

    struct SavedSpot: Codable, Equatable {
        var latitude: Double
        var longitude: Double
        var savedAt: Date
        var coordinate: GeoCoordinate { GeoCoordinate(latitude: latitude, longitude: longitude) }
    }

    enum Thresholds {
        /// Phase 0 target: precise enough to pin content to a spot.
        static let preciseHorizontal: Double = 1.5
        static let preciseYaw: Double = 5
        /// Good enough to show markers at all.
        static let usableHorizontal: Double = 10
        static let usableYaw: Double = 15
    }

    private static let savedSpotKey = "layr.geospatialTest.savedSpot"
    private static let privacyAcceptedKey = "layr.geospatialTest.privacyAccepted"

    @Published private(set) var stage: Stage = .notStarted
    @Published private(set) var horizontalAccuracy: Double?
    @Published private(set) var verticalAccuracy: Double?
    @Published private(set) var yawAccuracy: Double?
    @Published private(set) var cameraCoordinate: GeoCoordinate?
    @Published private(set) var vpsAvailable: Bool?
    @Published private(set) var markerCount = 0
    @Published private(set) var message: String?
    @Published private(set) var savedSpot: SavedSpot?
    @Published var privacyAccepted = UserDefaults.standard.bool(forKey: GeospatialTestModel.privacyAcceptedKey)

    let arView = ARView(frame: .zero, cameraMode: .ar, automaticallyConfigureSession: false)

    private var garSession: GARSession?
    private var locationManager: CLLocationManager?
    private var anchors: [GARAnchor] = []
    private var pendingFutures: [UUID: GARFuture] = [:]
    private var lastFrame: ARFrame?
    private var lastTrackingUpdate = Date.distantPast

    override init() {
        super.init()
        if let data = UserDefaults.standard.data(forKey: Self.savedSpotKey) {
            savedSpot = try? JSONDecoder().decode(SavedSpot.self, from: data)
        }
    }

    var isUsable: Bool {
        guard stage == .tracking, let h = horizontalAccuracy, let y = yawAccuracy else { return false }
        return h <= Thresholds.usableHorizontal && y <= Thresholds.usableYaw
    }

    var isPrecise: Bool {
        guard stage == .tracking, let h = horizontalAccuracy, let y = yawAccuracy else { return false }
        return h <= Thresholds.preciseHorizontal && y <= Thresholds.preciseYaw
    }

    /// Meters from the camera to the saved spot, when both are known.
    var distanceToSavedSpot: Double? {
        guard let spot = savedSpot, let here = cameraCoordinate else { return nil }
        return GeoMath.distance(here, spot.coordinate)
    }

    // MARK: Lifecycle

    func acceptPrivacyNotice() {
        UserDefaults.standard.set(true, forKey: Self.privacyAcceptedKey)
        privacyAccepted = true
        start()
    }

    func start() {
        guard privacyAccepted else { return }
        guard AppConfig.arCoreAPIKey != nil else {
            stage = .needsKey
            return
        }
        guard ARWorldTrackingConfiguration.isSupported else {
            stage = .unsupported("This device can't run ARKit world tracking.")
            return
        }
        let configuration = ARWorldTrackingConfiguration()
        configuration.worldAlignment = .gravity
        configuration.planeDetection = .horizontal
        arView.session.run(configuration)

        if locationManager == nil {
            let manager = CLLocationManager()
            manager.delegate = self   // triggers locationManagerDidChangeAuthorization
            locationManager = manager
        } else if let manager = locationManager {
            locationManagerDidChangeAuthorization(manager)
        }
    }

    func pause() {
        arView.session.pause()
    }

    // MARK: Location permission

    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        switch manager.authorizationStatus {
        case .authorizedWhenInUse, .authorizedAlways:
            guard manager.accuracyAuthorization == .fullAccuracy else {
                stage = .needsLocationPermission
                message = "Turn on Precise Location for Layr in Settings."
                return
            }
            setUpGARSession()
            manager.requestLocation()
        case .notDetermined:
            // ARCore never asks for location itself; the app must.
            manager.requestWhenInUseAuthorization()
        default:
            stage = .needsLocationPermission
            message = "Location is off for Layr. Turn it on in Settings to use this test."
        }
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard let location = locations.last, let garSession else { return }
        garSession.checkVPSAvailability(coordinate: location.coordinate) { [weak self] availability in
            DispatchQueue.main.async { self?.vpsAvailable = (availability == .available) }
        }
    }

    func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {}

    // MARK: ARCore

    private func setUpGARSession() {
        guard garSession == nil, let key = AppConfig.arCoreAPIKey else { return }
        let session: GARSession
        do {
            session = try GARSession(apiKey: key, bundleIdentifier: nil)
        } catch let error as NSError {
            stage = .failed("Couldn't start ARCore (error \(error.code)).")
            return
        }
        guard session.isGeospatialModeSupported(.enabled) else {
            stage = .unsupported("The Geospatial API isn't supported on this iPhone.")
            return
        }
        let configuration = GARSessionConfiguration()
        configuration.geospatialMode = .enabled
        var error: NSError?
        session.setConfiguration(configuration, error: &error)
        if let error {
            stage = .failed("Couldn't configure ARCore (error \(error.code)).")
            return
        }
        garSession = session
        stage = .localizing
        message = "Point the camera at buildings, signs and the street around you."
    }

    /// Called for every camera frame. Returns the ARCore frame for rendering.
    func update(_ frame: ARFrame) -> GARFrame? {
        lastFrame = frame
        guard let garSession, let garFrame = try? garSession.update(frame) else { return nil }
        guard let earth = garFrame.earth else { return garFrame }

        // Publishing every frame (60 per second) is wasteful; 5 per second is plenty for the meter.
        let now = Date()
        guard now.timeIntervalSince(lastTrackingUpdate) > 0.2 else { return garFrame }
        lastTrackingUpdate = now

        if earth.earthState != .enabled {
            stage = .failed(Self.describe(earth.earthState))
            return garFrame
        }
        guard earth.trackingState == .tracking, let transform = earth.cameraGeospatialTransform else {
            if stage == .tracking { stage = .localizing }
            return garFrame
        }
        stage = .tracking
        horizontalAccuracy = transform.horizontalAccuracy
        verticalAccuracy = transform.verticalAccuracy
        yawAccuracy = transform.orientationYawAccuracy
        cameraCoordinate = GeoCoordinate(transform.coordinate)
        if isPrecise {
            message = nil
        } else if stage == .tracking {
            message = "Keep pointing the camera at buildings until the meter turns green."
        }
        return garFrame
    }

    // MARK: Markers

    /// Pin a marker on the ground 2 m in front of the camera, and save that spot.
    func placeMarkerAhead() {
        guard let garSession, let frame = lastFrame, isPrecise else { return }
        var ahead = frame.camera.transform
        let forward = -simd_make_float3(ahead.columns.2.x, 0, ahead.columns.2.z)
        let flat = simd_length(forward) > 0.01 ? simd_normalize(forward) : simd_make_float3(0, 0, -1)
        let position = simd_make_float3(ahead.columns.3) + flat * 2
        ahead.columns.3 = simd_make_float4(position, 1)
        do {
            let geo = try garSession.geospatialTransform(transform: ahead)
            let coordinate = GeoCoordinate(geo.coordinate)
            addTerrainAnchor(at: coordinate)
            save(spot: coordinate)
            message = "Marker placed and saved. Close the app, come back, and tap Restore to check it lands in the same spot."
        } catch {
            message = "Couldn't work out that spot. Try again."
        }
    }

    /// Recreate the marker at the saved spot. The exit test for Phase 0.
    func restoreSavedSpot() {
        guard let spot = savedSpot, isUsable else { return }
        addTerrainAnchor(at: spot.coordinate)
        message = "Restored. Is it on the same spot as before? Within about a meter passes."
    }

    func clearMarkers() {
        pendingFutures.values.forEach { $0.cancel() }
        pendingFutures.removeAll()
        anchors.forEach { garSession?.remove($0) }
        anchors.removeAll()
        markerCount = 0
    }

    private func addTerrainAnchor(at coordinate: GeoCoordinate) {
        guard let garSession else { return }
        let id = UUID()
        do {
            pendingFutures[id] = try garSession.createAnchorOnTerrain(
                coordinate: coordinate.clCoordinate, altitudeAboveTerrain: 0,
                eastUpSouthQAnchor: simd_quaternion(0, 0, 0, 1)
            ) { [weak self] anchor, state in
                DispatchQueue.main.async {
                    guard let self else { return }
                    self.pendingFutures.removeValue(forKey: id)
                    guard state == .success, let anchor else {
                        self.message = "ARCore couldn't place the marker on the ground here (\(Self.describe(state)))."
                        return
                    }
                    self.anchors.append(anchor)
                    self.markerCount = self.anchors.count
                }
            }
        } catch {
            message = "Couldn't place the marker: \(error.localizedDescription)"
        }
    }

    private func save(spot coordinate: GeoCoordinate) {
        let spot = SavedSpot(latitude: coordinate.latitude, longitude: coordinate.longitude, savedAt: Date())
        savedSpot = spot
        if let data = try? JSONEncoder().encode(spot) {
            UserDefaults.standard.set(data, forKey: Self.savedSpotKey)
        }
    }

    // MARK: Messages

    private static func describe(_ state: GAREarthState) -> String {
        switch state {
        case .errorNotAuthorized:
            return "Google didn't accept the ARCore key. Check the key in Secrets.xcconfig, that the ARCore API is on, and that the key allows this app's bundle ID."
        case .errorResourceExhausted:
            return "ARCore's free request limit was reached. Try again later."
        case .errorInternal:
            return "ARCore had an internal error. Close and reopen the test."
        default:
            return "ARCore stopped (state \(state.rawValue))."
        }
    }

    private static func describe(_ state: GARTerrainAnchorState) -> String {
        switch state {
        case .errorNotAuthorized: return "key not accepted"
        case .errorUnsupportedLocation: return "no terrain data here"
        case .errorInternal: return "internal error"
        default: return "state \(state.rawValue)"
        }
    }
}
