export default function RiskGraphs() {
  return (
    <section className="mb-12">
      <h2 className="text-xl font-semibold text-red-300 mb-4">
        Risk Overview
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Risk Score */}
        <div className="bg-gradient-to-br from-[#2a0f14] to-[#140508]
                        border border-red-900/30 rounded-xl p-6">
          <p className="text-sm text-[#f2dede]/70 mb-2">Overall Risk Score</p>
          <p className="text-4xl font-bold text-red-400">72</p>
          <p className="text-xs text-[#f2dede]/60 mt-1">
            ML confidence based scoring
          </p>
        </div>

        {/* Severity Breakdown */}
        <div className="bg-gradient-to-br from-[#2a0f14] to-[#140508]
                        border border-red-900/30 rounded-xl p-6">
          <p className="text-sm text-[#f2dede]/70 mb-4">
            Vulnerability Severity
          </p>

          <ul className="space-y-2 text-sm">
            <li className="flex justify-between text-red-400">
              <span>Critical</span>
              <span>3</span>
            </li>
            <li className="flex justify-between text-orange-400">
              <span>High</span>
              <span>7</span>
            </li>
            <li className="flex justify-between text-yellow-400">
              <span>Medium</span>
              <span>12</span>
            </li>
            <li className="flex justify-between text-green-400">
              <span>Low</span>
              <span>5</span>
            </li>
          </ul>
        </div>

        {/* Exploitability */}
        <div className="bg-gradient-to-br from-[#2a0f14] to-[#140508]
                        border border-red-900/30 rounded-xl p-6">
          <p className="text-sm text-[#f2dede]/70 mb-2">
            Exploit Likelihood
          </p>
          <p className="text-3xl font-semibold text-fuchsia-400">
            Moderate
          </p>
          <p className="text-xs text-[#f2dede]/60 mt-1">
            Based on observed attack behavior
          </p>
        </div>

      </div>
    </section>
  );
}
