import Foundation

/// The scanner: what a phone held up and pointed along a compass heading is looking at.
public enum Scanner {
    public struct Reading: Equatable {
        public init() {}
        public var mid: ScanItem?      // what the sights are on
        public var left = 0            // signals out of view to the left
        public var right = 0
    }
    /// How many degrees of the horizon the screen shows.
    public static let fov = 66.0

    public static func read(heading: Double, scan: [ScanItem]) -> Reading {
        var r = Reading()
        var best = 9.0
        for it in scan {
            let d = Geo.angDiff(heading, it.brg)
            if abs(d) > fov / 2 { if d < 0 { r.left += 1 } else { r.right += 1 }; continue }
            if abs(d) < best { best = abs(d); r.mid = it }
        }
        return r
    }
}
