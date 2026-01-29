const items = [
  "Active & Passive Testing Modes",
  "Scope-Aware Attack Simulation",
  "ML-Assisted Anomaly Detection",
  "Live Scan Telemetry",
  "Evidence-Based Reporting",
  "Customizable Scan Profiles"
];

export default function ExpandableFeatures() {
  return (
    <section className="bg-slate-900 text-white py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-8">
          Platform Capabilities
        </h2>

        <div className="space-y-4">
          {items.map(item => (
            <div
              key={item}
              className="border-b border-slate-700 py-4 flex justify-between"
            >
              <span>{item}</span>
              <span className="text-yellow-400">+</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
