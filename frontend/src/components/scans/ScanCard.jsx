import ScanStatusBadge from "./ScanStatusBadge";

export default function ScanCard({ scan, onConfigure }) {
  return (
    <div className="bg-gradient-to-br from-[#2a0f14] to-[#140508]
                    border border-red-900/30 rounded-xl p-6
                    hover:border-red-500/50 transition">

      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-white">
          {scan.name}
        </h3>
        <ScanStatusBadge status="Idle" />
      </div>

      <p className="text-sm text-gray-300 mb-6 leading-relaxed">
        {scan.description}
      </p>

      <div className="flex justify-between items-center">
        <span className="text-xs text-red-300">
          Risk: {scan.risk}
        </span>

        <button
          onClick={onConfigure}
          className="bg-gradient-to-r from-[#b11226] via-[#8b1538] to-[#5a1b6b]
                     text-white px-4 py-2 rounded-md text-sm font-medium
                     hover:opacity-90 transition"
        >
          Configure
        </button>
      </div>
    </div>
  );
}
