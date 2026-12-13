import SwiftUI
import LayrCore

struct HomeView: View {
    var body: some View {
        NavigationStack {
            List {
                Section {
                    if let walk = ExperienceLibrary.testWalk {
                        NavigationLink {
                            WalkView(experience: walk)
                        } label: {
                            row("Test walk around you", detail: "Five stops that move to wherever you are. Walk it for real or simulate it.", icon: "figure.walk")
                        }
                    } else {
                        Text("The test walk could not be loaded.").foregroundStyle(.red)
                    }
                    NavigationLink {
                        GeospatialTestView()
                    } label: {
                        row("Precise positioning test", detail: "Find your position to about a meter and pin a 3D marker to an exact spot.", icon: "scope")
                    }
                } header: {
                    Text("Phase 0 tests")
                }

                Section {
                    LabeledContent("ARCore key", value: AppConfig.arCoreAPIKey == nil ? "Not set" : "Set")
                    LabeledContent("Version", value: Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "?")
                } header: {
                    Text("Setup")
                } footer: {
                    if AppConfig.arCoreAPIKey == nil {
                        Text("The positioning test needs your ARCore key in ios/Secrets.xcconfig. The test walk works without it.")
                    }
                }
            }
            .navigationTitle("Layr")
        }
    }

    private func row(_ title: String, detail: String, icon: String) -> some View {
        HStack(alignment: .top, spacing: 12) {
            Image(systemName: icon)
                .font(.title2)
                .frame(width: 32)
                .foregroundStyle(.tint)
            VStack(alignment: .leading, spacing: 4) {
                Text(title).font(.headline)
                Text(detail).font(.subheadline).foregroundStyle(.secondary)
            }
        }
        .padding(.vertical, 4)
    }
}
