import { useState } from "react";

export default function Reports() {
  // Temporary mock data (will be replaced by backend later)
  const [reports] = useState([
    {
      id: 1,
      target: "https://example.com",
      scanType: "Full Web Scan",
      date: "2026-01-12",
      riskScore: 72,
    },
    {
      id: 2,
      target: "https://api.example.com",
      scanType: "API Security Scan",
      date: "2026-01-10",
      riskScore: 45,
    },
  ]);

  function downloadReport() {
    // Backend already supports this
    window.open("http://127.0.0.1:8000/report/pdf", "_blank");
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-6">
        Security Reports
      </h1>

      <p className="text-gray-400 mb-8 max-w-3xl">
        Access detailed security assessment reports generated from your scans.
        Each report contains detected vulnerabilities, severity analysis,
        ML-based risk scoring, and remediation guidance.
      </p>

      <div className="overflow-x-auto rounded-xl border border-red-900/30">
        <table className="w-full text-sm text-left text-gray-300">
          <thead className="text-xs uppercase bg-[#1a080c]">
            <tr>
              <th className="px-4 py-3">Target</th>
              <th className="px-4 py-3">Scan Type</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Risk Score</th>
              <th className="px-4 py-3">Report</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((report) => (
              <tr
                key={report.id}
                className="border-b border-red-900/20
                           hover:bg-[#2a0f14]/40 transition"
              >
                <td className="px-4 py-3">
                  {report.target}
                </td>

                <td className="px-4 py-3">
                  {report.scanType}
                </td>

                <td className="px-4 py-3">
                  {report.date}
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`font-semibold ${
                      report.riskScore > 70
                        ? "text-red-400"
                        : report.riskScore > 40
                        ? "text-yellow-400"
                        : "text-green-400"
                    }`}
                  >
                    {report.riskScore}
                  </span>
                </td>

                <td className="px-4 py-3">
                  <button
                    onClick={downloadReport}
                    className="bg-gradient-to-r from-[#b11226] via-[#8b1538] to-[#5a1b6b]
                               text-white px-4 py-2 rounded-md text-xs font-semibold
                               hover:opacity-90 transition"
                  >
                    Download PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {reports.length === 0 && (
        <p className="text-gray-500 mt-6">
          No reports available yet. Run a scan to generate reports.
        </p>
      )}
    </div>
  );
}
