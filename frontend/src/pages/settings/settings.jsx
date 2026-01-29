import { useState } from "react";

export default function Settings() {
  const [safeMode, setSafeMode] = useState(false);

  return (
    <div className="space-y-8 max-w-3xl">
      <header>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-slate-400 text-sm">
          Configure scan behavior and environment
        </p>
      </header>

      {/* Scan Safety */}
      <section className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-medium">Scan Safety</h2>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Safe Mode</p>
            <p className="text-sm text-slate-400">
              Restrict scans to lab / test environments
            </p>
          </div>

          <button
            onClick={() => setSafeMode(!safeMode)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition
              ${
                safeMode
                  ? "bg-green-600/20 text-green-400"
                  : "bg-slate-800 text-slate-400"
              }`}
          >
            {safeMode ? "Enabled" : "Disabled"}
          </button>
        </div>
      </section>

      {/* Environment */}
      <section className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 space-y-2">
        <h2 className="text-lg font-medium">Environment</h2>
        <p className="text-sm text-slate-400">Current mode</p>

        <div className="inline-flex items-center px-3 py-1 rounded-md bg-blue-500/15 text-blue-400 text-sm font-medium">
          Lab / Authorized
        </div>
      </section>
    </div>
  );
}
