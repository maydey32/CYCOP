import RiskGraphs from "./RiskGraphs";
import TrafficCharts from "./TrafficCharts";

export default function Analysis() {
  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">
          Scan Analysis
        </h1>
        <p className="text-[#f2dede]/80 mt-2">
          Detailed vulnerability insights, risk scoring, and traffic behavior
        </p>
      </div>

      {/* Risk Section */}
      <RiskGraphs />

      {/* Traffic Section */}
      <TrafficCharts />
    </div>
  );
}
