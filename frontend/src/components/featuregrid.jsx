import { useState } from "react";
import FeatureInfoModal from "./FeatureInfoModal";
import { FEATURE_INFO } from "../data/featureInfo";

const features = [
  {
    key: "Know",
    title: "Know",
    desc: "Discover exposed surfaces, inputs, and behaviors across your application."
  },
  {
    key: "Expose",
    title: "Expose",
    desc: "Identify vulnerabilities, misconfigurations, and logic flaws that matter."
  },
  {
    key: "Explore",
    title: "Explore",
    desc: "Actively test access paths, authentication flows, and assumptions."
  },
  {
    key: "Fix",
    title: "Fix",
    desc: "Get evidence-backed findings with clear remediation guidance."
  }
];

export default function FeatureGrid() {
  const [activeFeature, setActiveFeature] = useState(null);

  return (
    <>
      <section className="bg-slate-950 py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 px-6">
          {features.map((feature) => (
            <div
              key={feature.key}
              onClick={() => setActiveFeature(FEATURE_INFO[feature.key])}
              className="
                cursor-pointer
                bg-gradient-to-br from-[#f5e9eb] via-[#f0dfe3] to-[#e8d6dd]
                text-slate-800 rounded-xl p-6 shadow-lg
                border border-[#e2cfd6]/60
                hover:shadow-xl transition-shadow duration-300
              "
            >
              <h4 className="text-lg font-bold mb-2">
                {feature.title}
              </h4>
              <p className="text-sm text-slate-600">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <FeatureInfoModal
        feature={activeFeature}
        onClose={() => setActiveFeature(null)}
      />
    </>
  );
}
