import ARCore
import ARKit
import RealityKit
import SwiftUI
import simd

/// Shows the camera and draws a marker at every ARCore anchor.
struct GeospatialARView: UIViewRepresentable {
    let model: GeospatialTestModel

    func makeUIView(context: Context) -> ARView { model.arView }
    func updateUIView(_ uiView: ARView, context: Context) {}
    func makeCoordinator() -> Coordinator { Coordinator(model) }

    final class Coordinator: NSObject, ARSessionDelegate {
        private let model: GeospatialTestModel
        private let root = AnchorEntity(world: matrix_identity_float4x4)
        private var markers: [UUID: Entity] = [:]

        init(_ model: GeospatialTestModel) {
            self.model = model
            super.init()
            model.arView.session.delegate = self
            model.arView.scene.addAnchor(root)
        }

        func session(_ session: ARSession, didUpdate frame: ARFrame) {
            guard let garFrame = model.update(frame) else { return }
            root.isEnabled = model.isUsable

            var seen = Set<UUID>()
            for anchor in garFrame.anchors {
                seen.insert(anchor.identifier)
                let marker: Entity
                if let existing = markers[anchor.identifier] {
                    marker = existing
                } else {
                    marker = Self.makeMarker()
                    marker.setParent(root)
                    markers[anchor.identifier] = marker
                }
                marker.transform = Transform(matrix: anchor.transform)
                marker.isEnabled = anchor.trackingState == .tracking
            }
            for (id, marker) in markers where !seen.contains(id) {
                marker.removeFromParent()
                markers[id] = nil
            }
        }

        /// A simple pin: a thin post with a ball on top and a ring on the ground, so you can
        /// see exactly where the spot is.
        static func makeMarker() -> Entity {
            let pin = Entity()
            let accent = SimpleMaterial(color: .systemOrange, isMetallic: false)
            let post = ModelEntity(mesh: .generateBox(size: [0.03, 1.0, 0.03]), materials: [accent])
            post.position = [0, 0.5, 0]
            let ball = ModelEntity(mesh: .generateSphere(radius: 0.08), materials: [accent])
            ball.position = [0, 1.05, 0]
            // A plane with fully rounded corners is a disc (generateCylinder needs iOS 18).
            let ring = ModelEntity(mesh: .generatePlane(width: 0.5, depth: 0.5, cornerRadius: 0.25),
                                   materials: [SimpleMaterial(color: UIColor.systemOrange.withAlphaComponent(0.6), isMetallic: false)])
            ring.position = [0, 0.003, 0]
            pin.addChild(post)
            pin.addChild(ball)
            pin.addChild(ring)
            return pin
        }
    }
}
