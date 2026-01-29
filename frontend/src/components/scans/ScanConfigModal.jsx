import { useState } from "react";

export default function ScanConfigModal({ scan, onClose }) {
  const [target, setTarget] = useState("");

  function handleStartScan() {
    // Backend integration later
    console.log("Starting scan:", scan.id, target);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-[#120608] border border-red-900/40 rounded-xl
                      p-6 w-full max-w-md">

        <h2 className="text-xl font-semibold text-white mb-2">
          {scan.name}
        </h2>

        <p className="text-sm text-gray-400 mb-4">
          Configure target and launch this scan.
        </p>

        <input
          type="text"
          placeholder="https://example.com"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className="w-full px-4 py-2 rounded-md bg-black/40
                     border border-gray-700 text-white mb-4"
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-300 hover:text-white"
          >
            Cancel
          </button>

          <button
            onClick={handleStartScan}
            className="bg-gradient-to-r from-[#b11226] via-[#8b1538] to-[#5a1b6b]
                       text-white px-4 py-2 rounded-md text-sm font-semibold"
          >
            Start Scan
          </button>
        </div>
      </div>
    </div>
  );
}
