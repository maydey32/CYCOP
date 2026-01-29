export default function SeverityChart({
  data = { critical: 0, high: 0, medium: 0, low: 0 }
}) {
  const items = [
    { label: "Critical", value: data.critical, color: "bg-red-600" },
    { label: "High", value: data.high, color: "bg-orange-500" },
    { label: "Medium", value: data.medium, color: "bg-yellow-400" },
    { label: "Low", value: data.low, color: "bg-green-400" },
  ];

  return (
    <div className="bg-[#111827] border border-white/10 rounded-xl p-6">
      <h3 className="text-sm text-gray-400 mb-4">
        Vulnerability Severity Breakdown
      </h3>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-xs mb-1">
              <span>{item.label}</span>
              <span>{item.value}</span>
            </div>
            <div className="h-2 bg-white/10 rounded">
              <div
                className={`h-2 rounded ${item.color}`}
                style={{ width: `${item.value * 10}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
