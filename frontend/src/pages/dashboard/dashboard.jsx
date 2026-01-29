import { useNavigate } from "react-router-dom";

const mockScans = [
  {
    id: "scan-001",
    name: "Quick Web Scan",
    target: "https://example.com",
    status: "Completed",
    findings: 12,
  },
  {
    id: "scan-002",
    name: "Full Attack Simulation",
    target: "https://shop.example.com",
    status: "Running",
    findings: "-",
  },
  {
    id: "scan-003",
    name: "OWASP Top 10 Scan",
    target: "https://api.example.com",
    status: "Queued",
    findings: "-",
  },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">
          Overview of your security assessments
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Scans" value="23" />
        <StatCard title="Active Scans" value="2" />
        <StatCard title="Critical Findings" value="5" />
        <StatCard title="Average Risk Score" value="7.8" />
      </div>

      {/* Recent Scans Table */}
      <div className="bg-[#111827] border border-white/10 rounded-xl">
        <div className="px-6 py-4 border-b border-white/10">
          <h2 className="font-semibold">Recent Assessments</h2>
        </div>

        <table className="w-full text-sm">
          <thead className="text-gray-400">
            <tr className="text-left">
              <th className="px-6 py-3">Scan</th>
              <th className="px-6 py-3">Target</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Findings</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>

          <tbody>
            {mockScans.map(scan => (
              <tr
                key={scan.id}
                className="border-t border-white/5 hover:bg-white/5 transition"
              >
                <td className="px-6 py-4">{scan.name}</td>
                <td className="px-6 py-4 text-gray-400">
                  {scan.target}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={scan.status} />
                </td>
                <td className="px-6 py-4">{scan.findings}</td>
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

/* ----------------- Helper Components ----------------- */

function StatCard({ title, value }) {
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
