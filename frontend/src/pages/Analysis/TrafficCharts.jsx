export default function TrafficCharts() {
  return (
    <section>
      <h2 className="text-xl font-semibold text-red-300 mb-4">
        Traffic & Behavior Analysis
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Request Volume */}
        <div className="bg-gradient-to-br from-[#2a0f14] to-[#140508]
                        border border-red-900/30 rounded-xl p-6">
          <p className="text-sm text-[#f2dede]/70 mb-2">
            Request Volume
          </p>

          <div className="h-32 flex items-center justify-center
                          text-[#f2dede]/40 text-sm">
            Traffic timeline graph placeholder
          </div>
        </div>

        {/* Anomaly Detection */}
        <div className="bg-gradient-to-br from-[#2a0f14] to-[#140508]
                        border border-red-900/30 rounded-xl p-6">
          <p className="text-sm text-[#f2dede]/70 mb-2">
            Detected Anomalies
          </p>

          <ul className="text-sm space-y-2 mt-4">
            <li className="text-red-400">
              • Unusual authentication failure rate
            </li>
            <li className="text-orange-400">
              • Suspicious parameter fuzzing detected
            </li>
            <li className="text-yellow-400">
              • Rate-limit threshold inconsistencies
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}
