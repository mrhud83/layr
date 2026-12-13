import MapKit
import SwiftUI
import LayrCore

struct WalkView: View {
    @StateObject private var controller: WalkController
    @State private var camera: MapCameraPosition = .automatic

    init(experience: Experience) {
        _controller = StateObject(wrappedValue: WalkController(experience: experience))
    }

    var body: some View {
        VStack(spacing: 0) {
            map
            controls
        }
        .navigationTitle(controller.experience.title)
        .navigationBarTitleDisplayMode(.inline)
        .onAppear { controller.onAppear() }
        .onDisappear { controller.onDisappear() }
        .onChange(of: controller.experience.origin) { _, _ in camera = .automatic }
        .sheet(item: $controller.presentedStop) { stop in
            StopCardView(stop: stop)
                .presentationDetents([.medium, .large])
        }
    }

    private var map: some View {
        Map(position: $camera) {
            ForEach(controller.experience.stops) { stop in
                MapCircle(center: stop.location.clCoordinate, radius: stop.trigger.radius)
                    .foregroundStyle(color(for: stop).opacity(0.2))
                    .stroke(color(for: stop), lineWidth: 2)
                Annotation(stop.title, coordinate: stop.location.clCoordinate) {
                    Image(systemName: controller.visited.contains(stop.id) ? "checkmark.circle.fill" : "mappin.circle.fill")
                        .font(.title2)
                        .foregroundStyle(.white, color(for: stop))
                        .onTapGesture { controller.presentedStop = stop }
                }
            }
            if let fix = controller.position {
                MapCircle(center: fix.coordinate.clCoordinate, radius: max(fix.horizontalAccuracy, 1))
                    .foregroundStyle(Color.orange.opacity(0.15))
                Annotation("You", coordinate: fix.coordinate.clCoordinate) {
                    Circle()
                        .fill(Color.orange)
                        .frame(width: 16, height: 16)
                        .overlay(Circle().stroke(Color.white, lineWidth: 3))
                        .shadow(radius: 2)
                }
            }
        }
        .mapStyle(.standard(elevation: .flat, pointsOfInterest: .excludingAll))
    }

    private var controls: some View {
        VStack(alignment: .leading, spacing: 10) {
            Picker("Source", selection: $controller.source) {
                ForEach(WalkController.Source.allCases) { Text($0.rawValue).tag($0) }
            }
            .pickerStyle(.segmented)

            HStack {
                if controller.source == .simulated {
                    Button {
                        controller.togglePlay()
                    } label: {
                        Label(controller.isPlaying ? "Pause" : "Walk", systemImage: controller.isPlaying ? "pause.fill" : "play.fill")
                    }
                    .buttonStyle(.borderedProminent)

                    Button("Restart") { controller.restart() }
                        .buttonStyle(.bordered)

                    Spacer()
                    Stepper("\(Int(controller.speedMultiplier))×", value: $controller.speedMultiplier, in: 1...20, step: 1)
                        .fixedSize()
                } else {
                    Button("Move walk here") { controller.moveWalkHere() }
                        .buttonStyle(.bordered)
                        .disabled(!controller.hasLiveFix)
                    Spacer()
                }
            }

            if controller.source == .simulated {
                ProgressView(value: controller.progress)
            }

            statusLine
        }
        .padding()
        .background(.bar)
    }

    @ViewBuilder
    private var statusLine: some View {
        VStack(alignment: .leading, spacing: 4) {
            if controller.locationDenied {
                Text("Location is off for Layr. Live GPS and moving the walk to you need it (Settings > Layr > Location).")
                    .foregroundStyle(.orange)
            } else if !controller.isRelocated {
                Text("Waiting for your location to move the walk to you…")
                    .foregroundStyle(.secondary)
            }
            HStack {
                Text("Visited \(controller.visited.count) of \(controller.experience.stops.count)")
                Spacer()
                if let fix = controller.position {
                    Text("±\(Int(fix.horizontalAccuracy.rounded())) m")
                        .monospacedDigit()
                }
            }
            if let next = controller.nextStop {
                if let d = controller.distanceToNextStop {
                    Text("Next: \(next.title), \(Int(d.rounded())) m away")
                } else {
                    Text("Next: \(next.title)")
                }
            } else {
                Text("All stops visited.")
            }
            if let line = controller.log.first {
                Text(line).foregroundStyle(.secondary).lineLimit(1)
            }
        }
        .font(.footnote)
    }

    private func color(for stop: Stop) -> Color {
        if controller.visited.contains(stop.id) { return .green }
        if controller.nextStop?.id == stop.id { return .blue }
        return .gray
    }
}
