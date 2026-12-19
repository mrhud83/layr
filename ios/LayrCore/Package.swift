// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "LayrCore",
    platforms: [.iOS(.v17), .macOS(.v13)],
    products: [
        .library(name: "LayrCore", targets: ["LayrCore"]),
    ],
    targets: [
        .target(name: "LayrCore"),
        .testTarget(name: "LayrCoreTests", dependencies: ["LayrCore"]),
    ]
)
