export default function RecentActivity({ activity }) {
  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold text-white mb-4">
        Recent Activity
      </h2>

      <div
        className="rounded-xl p-6 bg-gradient-to-br from-[#2a0f14] to-[#140508]
                   border border-red-900/30 space-y-4"
      >
        {activity.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4"
          >
            <div className="w-2 h-2 mt-2 rounded-full bg-red-500"></div>

            <div>
              <p className="text-sm text-gray-200">
                {item.message}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {item.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
