export default function StatCard({ title, value, trend }) {
  return (
    <div
      className="rounded-xl p-6 bg-gradient-to-br from-[#2a0f14] to-[#140508]
                 border border-red-900/30 hover:border-red-500/50
                 transition shadow-md"
    >
      <p className="text-sm text-gray-400 mb-1">
        {title}
      </p>

      <p className="text-3xl font-bold text-white">
        {value}
      </p>

      {trend && (
        <p
          className={`text-sm mt-2 ${
            trend > 0 ? "text-green-400" : "text-red-400"
          }`}
        >
          {trend > 0 ? "▲" : "▼"} {Math.abs(trend)}%
        </p>
      )}
    </div>
  );
}
