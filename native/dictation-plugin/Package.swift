// swift-tools-version: 5.9
// The Rulebook AI's talk-to-text plugin, installed like any Capacitor plugin so the app registers it at launch.
import PackageDescription

let package = Package(
    name: "RulebookDictation",
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "RulebookDictation", targets: ["DictationPlugin"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor-swift-pm.git", from: "8.0.0")
    ],
    targets: [
        .target(
            name: "DictationPlugin",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor-swift-pm"),
                .product(name: "Cordova", package: "capacitor-swift-pm")
            ],
            path: "ios/Sources/DictationPlugin")
    ]
)
