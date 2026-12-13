import SwiftUI
import UIKit
import LayrCore

/// The basic card shown when a stop fires. Phase 1 replaces this with presentation templates.
struct StopCardView: View {
    let stop: Stop
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    Text(stop.levelName.uppercased())
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(.secondary)
                    ForEach(Array(stop.content.enumerated()), id: \.offset) { _, block in
                        blockView(block)
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding()
            }
            .navigationTitle(stop.title)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Done") { dismiss() }
                }
            }
        }
    }

    @ViewBuilder
    private func blockView(_ block: ContentBlock) -> some View {
        switch block {
        case let .text(title, body):
            VStack(alignment: .leading, spacing: 6) {
                if let title { Text(title).font(.title3.weight(.semibold)) }
                Text(body)
            }
        case let .photo(asset, caption, credit):
            media(asset: asset, icon: "photo", label: caption ?? "Photo", detail: credit)
        case let .audio(asset, title, _):
            media(asset: asset, icon: "waveform", label: title ?? "Audio", detail: "Audio playback comes in Phase 1.")
        case let .video(asset, caption):
            media(asset: asset, icon: "play.rectangle", label: caption ?? "Video", detail: "Video playback comes in Phase 1.")
        case let .thenNow(thenAsset, caption, year):
            media(asset: thenAsset, icon: "clock.arrow.circlepath", label: caption ?? "Then and now",
                  detail: year.map { "Then: \($0)" })
        case let .model(asset, _, _):
            media(asset: asset, icon: "cube", label: "3D model: \(asset)",
                  detail: "Placed in the world by the positioning engine (Phase 2).")
        }
    }

    private func media(asset: String, icon: String, label: String, detail: String?) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            if let image = UIImage(named: asset) {
                Image(uiImage: image)
                    .resizable()
                    .scaledToFit()
                    .clipShape(RoundedRectangle(cornerRadius: 12))
            } else {
                RoundedRectangle(cornerRadius: 12)
                    .fill(Color.secondary.opacity(0.12))
                    .frame(height: 120)
                    .overlay(Image(systemName: icon).font(.largeTitle).foregroundStyle(.secondary))
            }
            Text(label).font(.subheadline.weight(.medium))
            if let detail { Text(detail).font(.footnote).foregroundStyle(.secondary) }
        }
    }
}
