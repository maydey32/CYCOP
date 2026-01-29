export default function ScanTemplates() {
  const templates = [
    {
      name: "Quick Web Scan",
      description: "Fast scan for common misconfigurations and exposures.",
    },
    {
      name: "Deep Auth Audit",
      description: "Focused testing of login, sessions, and access controls.",
    },
    {
      name: "API Attack Surface",
      description: "Enumerates and tests exposed API endpoints.",
    },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-6">
        Scan Templates
      </h1>

      <div className="space-y-4">
        {templates.map((t, i) => (
          <div
            key={i}
            className="border border-red-900/30 rounded-lg p-5
                       bg-gradient-to-r from-[#1a080c] to-[#0d0507]"
          >
            <h3 className="text-lg font-semibold text-white">
              {t.name}
            </h3>
            <p className="text-sm text-gray-400 mt-1">
              {t.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
