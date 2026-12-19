import Foundation

public enum RulesError: Error, CustomStringConvertible {
    case missingFile
    case script(String)
    case badReply(String)
    public var description: String {
        switch self {
        case .missingFile: return "rules.js is missing from the app"
        case .script(let m): return "rules error: \(m)"
        case .badReply(let m): return "could not read the rules' reply: \(m)"
        }
    }
}

/// Anything that can answer the rules' calls. The app uses RulesEngine; tests can use another.
public protocol RulesBackend: AnyObject {
    func raw(_ name: String, _ args: [String: Any]) throws -> Data
}
public extension RulesBackend {
    func call<T: Decodable>(_ name: String, _ args: [String: Any] = [:], as type: T.Type = T.self) throws -> T {
        let data = try raw(name, args)
        do { return try JSONDecoder().decode(T.self, from: data) }
        catch { throw RulesError.badReply("\(name): \(error)") }
    }
    func send(_ name: String, _ args: [String: Any] = [:]) { _ = try? raw(name, args) }
}

#if canImport(JavaScriptCore)
import JavaScriptCore

/// Runs the shared game rules (games/rules, packed into rules.js) inside the app.
/// The app sends positions and taps in, and gets back what the player may see.
/// Everything crossing the boundary is JSON, so nothing here depends on how the rules work inside.
public final class RulesEngine: RulesBackend {
    private let ctx: JSContext
    private let fn: JSValue
    private var lastError: String?

    public init() throws {
        guard let url = Bundle.module.url(forResource: "rules", withExtension: "js"),
              let src = try? String(contentsOf: url, encoding: .utf8),
              let c = JSContext() else { throw RulesError.missingFile }
        ctx = c
        var caught: String?
        c.exceptionHandler = { _, e in caught = e?.toString() }
        c.evaluateScript(src)
        if let caught { throw RulesError.script(caught) }
        guard let f = c.objectForKeyedSubscript("LayrRules")?.objectForKeyedSubscript("call"), !f.isUndefined else {
            throw RulesError.script("LayrRules.call not found")
        }
        fn = f
        c.exceptionHandler = { [weak self] _, e in self?.lastError = e?.toString() ?? "unknown" }
    }

    /// Call one of the rules' entry points and get its reply as JSON bytes.
    public func raw(_ name: String, _ args: [String: Any] = [:]) throws -> Data {
        let body = try JSONSerialization.data(withJSONObject: args)
        lastError = nil
        let out = fn.call(withArguments: [name, String(decoding: body, as: UTF8.self)])
        if let e = lastError { throw RulesError.script(e) }
        guard let s = out?.toString() else { throw RulesError.badReply(name) }
        return Data(s.utf8)
    }
}
#endif
