export default function ScanList({ scans }) {
  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold text-white mb-4">
        Recent Scans
      </h2>

      <div className="overflow-x-auto rounded-xl border border-red-900/30">
        <table className="w-full text-sm text-left text-gray-300">
          <thead className="bg-[#1a080c] text-xs uppercase">
            <tr>
              <th className="px-4 py-3">Target</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Risk</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {scans.map((scan) => (
              <tr
                key={scan.id}
                className="border-b border-red-900/20
                           hover:bg-[#2a0f14]/40 transition"
              >
                <td className="px-4 py-3">
                  {scan.target}
                </td>

                <td className="px-4 py-3">
                  {scan.type}
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      scan.status === "Completed"
                        ? "bg-green-900/40 text-green-300"
                        : scan.status === "Running"
                        ? "bg-yellow-900/40 text-yellow-300"
                        : "bg-gray-800 text-gray-400"
                    }`}
                  >
                    {scan.status}
                  </span>
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`font-semibold ${
                      scan.risk > 70
                        ? "text-red-400"
                        : scan.risk > 40
                        ? "text-yellow-400"
                        : "text-green-400"
                    }`}
                  >
                    {scan.risk}
                  </span>
                </td>

                <td className="px-4 py-3">
                  <button
                    className="text-red-300 hover:text-red-200 text-xs font-semibold"
                  >
                    View Analysis →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
