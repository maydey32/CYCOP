export default function Findings() {
  const findings = [
    {
      id: "xss-1",
      title: "Possible Reflected XSS",
      severity: "High",
      target: "accounts-dev.sli.ke",
      type: "XSS",
    },
    {
      id: "rate-1",
      title: "Missing Rate Limiting",
      severity: "Medium",
      target: "accounts-dev.sli.ke",
      type: "Rate Limit",
    },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Findings</h1>
        <p className="text-slate-400 text-sm">
          Security issues detected across your scans
        </p>
      </header>

      <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-900">
            <tr className="text-left text-slate-400">
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Severity</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Target</th>
            </tr>
          </thead>
          <tbody>
            {findings.map((f) => (
              <tr
                key={f.id}
                className="border-t border-slate-800 hover:bg-slate-800/40 transition"
              >
                <td className="px-4 py-3 font-medium">{f.title}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium
                      ${
                        f.severity === "High"
                          ? "bg-red-500/15 text-red-400"
                          : "bg-yellow-500/15 text-yellow-400"
                      }`}
                  >
                    {f.severity}
                  </span>
                </td>
                <td className="px-4 py-3">{f.type}</td>
                <td className="px-4 py-3 text-slate-400">{f.target}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
