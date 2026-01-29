import { useNavigate } from "react-router-dom";

/* Temporary mock data (will be replaced by backend later) */
const scans = [
  {
    id: "scan-101",
    name: "Quick Web Scan",
    target: "https://example.com",
    status: "Completed",
    findings: 8,
    riskScore: 6.4,
  },
  {
    id: "scan-102",
    name: "Full Attack Simulation",
    target: "https://shop.example.com",
    status: "Running",
    findings: "-",
    riskScore: "-",
  },
  {
    id: "scan-103",
    name: "OWASP Top 10",
    target: "https://api.example.com",
    status: "Queued",
    findings: "-",
    riskScore: "-",
  },
];

export default function DashboardHome() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Security Dashboard</h1>
        <p className="text-sm text-gray-400 mt-1">
          Monitor assessments and analyze security posture
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <SummaryCard title="Total Scans" value="23" />
        <SummaryCard title="Active Scans" value="2" />
        <SummaryCard title="Critical Findings" value="5" />
        <SummaryCard title="Avg Risk Score" value="7.2" />
      </div>

      {/* Scan list */}
      <div className="bg-[#111827] border border-white/10 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10">
          <h2 className="font-semibold">Recent Assessments</h2>
        </div>

        <table className="w-full text-sm">
          <thead className="text-gray-400">
            <tr>
              <th className="px-6 py-3 text-left">Scan</th>
              <th className="px-6 py-3 text-left">Target</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Findings</th>
              <th className="px-6 py-3 text-left">Risk</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>

          <tbody>
            {scans.map(scan => (
              <tr
                key={scan.id}
                className="border-t border-white/5 hover:bg-white/5 transition"
              >
                <td className="px-6 py-4 font-medium">
                  {scan.name}
                </td>
                <td className="px-6 py-4 text-gray-400">
                  {scan.target}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={scan.status} />
                </td>
                <td className="px-6 py-4">{scan.findings}</td>
                <td className="px-6 py-4">{scan.riskScore}</td>
                <td className="px-6 py-4 text-right">
                  {scan.status === "Completed" && (
                    <button
                      onClick={() =>
                        navigate(`/app/analysis/${scan.id}`)
                      }
                      className="text-rose-400 hover:underline"
                    >
                      View Analysis
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- Helper Components ---------------- */

function SummaryCard({ title, value }) {
  return (
    <div className="bg-[#111827] border border-white/10 rounded-xl p-5">
      <p className="text-sm text-gray-400">{title}</p>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Completed: "bg-green-500/20 text-green-400",
    Running: "bg-blue-500/20 text-blue-400",
    Queued: "bg-yellow-500/20 text-yellow-400",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}
