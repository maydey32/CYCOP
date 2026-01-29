export default function RiskScoreGauge({ score = 0 }) {
  return (
    <div className="bg-[#111827] border border-white/10 rounded-xl p-6">
      <p className="text-sm text-gray-400 mb-2">Overall Risk Score</p>

      <div className="flex items-end gap-2">
        <span className="text-5xl font-bold text-red-400">
          {score.toFixed(1)}
        </span>
        <span className="text-gray-400 mb-1">/ 10</span>
      </div>

      <div className="mt-4 h-2 w-full bg-white/10 rounded">
        <div
          className="h-2 rounded bg-gradient-to-r from-green-400 via-yellow-400 to-red-500"
          style={{ width: `${(score / 10) * 100}%` }}
        />
      </div>
    </div>
  );
}
