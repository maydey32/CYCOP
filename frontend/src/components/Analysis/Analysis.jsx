import RiskScoreGauge from "./analysis/RiskScoreGauge";
import SeverityChart from "./analysis/SeverityChart";
import TimeLineGraph from "./analysis/TimeLineGraph";

export default function Analysis() {
  // TEMP data (will come from backend later)
  const riskScore = 8.1;

  const severityData = {
    critical: 3,
    high: 6,
    medium: 5,
    low: 4,
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] px-6 py-10">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">
          Scan Analysis
        </h1>
        <p className="text-gray-400 text-sm">
          Detailed security findings, risk scoring, and behavioral analytics
        </p>
      </div>

      {/* Top Summary Row */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <RiskScoreGauge score={riskScore} />

        <div className="md:col-span-2">
          <SeverityChart data={severityData} />
        </div>
      </div>

      {/* Timeline / Activity */}
      <div className="max-w-7xl mx-auto">
        <h2 className="text-lg font-semibold text-white mb-4">
          Scan Activity Timeline
        </h2>

        <TimeLineGraph />
      </div>
    </div>
  );
}
