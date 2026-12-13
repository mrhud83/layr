import SwiftUI
import LayrCore

struct GeospatialTestView: View {
    @StateObject private var model = GeospatialTestModel()

    var body: some View {
        Group {
            if !model.privacyAccepted {
                privacyNotice
            } else {
                ZStack(alignment: .bottom) {
                    GeospatialARView(model: model)
                        .ignoresSafeArea()
                    panel
                }
            }
        }
        .navigationTitle("Positioning test")
        .navigationBarTitleDisplayMode(.inline)
        .onAppear { model.start() }
        .onDisappear { model.pause() }
    }

    // MARK: Privacy notice

    private var privacyNotice: some View {
        VStack(alignment: .leading, spacing: 16) {
            Image(systemName: "scope").font(.largeTitle).foregroundStyle(.tint)
            Text("Before you start").font(.title2.weight(.semibold))
            Text("This test uses Google's ARCore Geospatial service to find your exact position. While it runs, it sends camera images and your approximate location to Google, which compares them with Street View imagery.")
            Text("Nothing is stored by Layr except the one spot you choose to save on this iPhone.")
                .foregroundStyle(.secondary)
            Spacer()
            Button {
                model.acceptPrivacyNotice()
            } label: {
                Text("I understand, start the test").frame(maxWidth: .infinity)
            }
            .buttonStyle(.borderedProminent)
            .controlSize(.large)
        }
        .padding(24)
    }

    // MARK: Panel

    private var panel: some View {
        VStack(alignment: .leading, spacing: 12) {
            stageLine
            if model.stage == .tracking || model.horizontalAccuracy != nil {
                meters
            }
            if let message = model.message {
                Text(message).font(.footnote)
            }
            if let spot = model.savedSpot {
                HStack {
                    Image(systemName: "mappin.and.ellipse")
                    if let d = model.distanceToSavedSpot {
                        Text("Saved spot \(String(format: "%.1f", d)) m away")
                    } else {
                        Text("Saved spot from \(spot.savedAt.formatted(date: .abbreviated, time: .shortened))")
                    }
                }
                .font(.footnote)
            }
            buttons
        }
        .padding()
        .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 16))
        .padding()
    }

    @ViewBuilder
    private var stageLine: some View {
        switch model.stage {
        case .notStarted:
            Label("Starting…", systemImage: "hourglass")
        case .needsKey:
            Label("Add your ARCore key to ios/Secrets.xcconfig, then rebuild.", systemImage: "key")
                .foregroundStyle(.orange)
        case .needsLocationPermission:
            Label("Location permission needed.", systemImage: "location.slash")
                .foregroundStyle(.orange)
        case let .unsupported(reason):
            Label(reason, systemImage: "iphone.slash").foregroundStyle(.orange)
        case .localizing:
            Label("Finding your position…", systemImage: "location.magnifyingglass")
        case .tracking:
            Label(model.isPrecise ? "Precise: ready to place" : "Tracking, still refining",
                  systemImage: model.isPrecise ? "checkmark.seal.fill" : "scope")
                .foregroundStyle(model.isPrecise ? Color.green : Color.primary)
        case let .failed(reason):
            Label(reason, systemImage: "exclamationmark.triangle").foregroundStyle(.red)
        }
        if model.vpsAvailable == false {
            Text("Google says precise positioning (VPS) isn't available here. Try a street with Street View coverage.")
                .font(.footnote)
                .foregroundStyle(.orange)
        }
    }

    private var meters: some View {
        HStack(spacing: 16) {
            meter("Position", value: model.horizontalAccuracy, unit: "m",
                  target: GeospatialTestModel.Thresholds.preciseHorizontal)
            meter("Heading", value: model.yawAccuracy, unit: "°",
                  target: GeospatialTestModel.Thresholds.preciseYaw)
            meter("Height", value: model.verticalAccuracy, unit: "m", target: nil)
        }
    }

    private func meter(_ title: String, value: Double?, unit: String, target: Double?) -> some View {
        let good = value.map { v in target.map { v <= $0 } ?? true } ?? false
        return VStack(alignment: .leading, spacing: 2) {
            Text(title).font(.caption).foregroundStyle(.secondary)
            Text(value.map { "±" + String(format: "%.1f", $0) + unit } ?? "–")
                .font(.headline.monospacedDigit())
                .foregroundStyle(target == nil ? Color.primary : (good ? Color.green : Color.orange))
            if let target {
                Text("target \(String(format: "%.1f", target))\(unit)")
                    .font(.caption2).foregroundStyle(.secondary)
            }
        }
    }

    private var buttons: some View {
        HStack {
            Button("Place 2 m ahead") { model.placeMarkerAhead() }
                .buttonStyle(.borderedProminent)
                .disabled(!model.isPrecise)
            Button("Restore") { model.restoreSavedSpot() }
                .buttonStyle(.bordered)
                .disabled(model.savedSpot == nil || !model.isUsable)
            Spacer()
            if model.markerCount > 0 {
                Button("Clear") { model.clearMarkers() }
                    .buttonStyle(.bordered)
            }
        }
    }
}
