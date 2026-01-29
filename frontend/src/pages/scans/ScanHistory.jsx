export default function ScanHistory() {
  const history = [
    {
      id: 1,
      target: "https://example.com",
      type: "Full Web Scan",
      status: "Completed",
    },
    {
      id: 2,
      target: "https://api.example.com",
      type: "API Scan",
      status: "Running",
    },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-6">
        Scan History
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-300">
          <thead className="text-xs uppercase bg-black/40">
            <tr>
              <th className="px-4 py-3">Target</th>
              <th className="px-4 py-3">Scan Type</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {history.map((scan) => (
              <tr
                key={scan.id}
                className="border-b border-gray-700"
              >
                <td className="px-4 py-3">{scan.target}</td>
                <td className="px-4 py-3">{scan.type}</td>
                <td className="px-4 py-3">{scan.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
