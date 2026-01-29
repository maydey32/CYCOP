import { useState } from "react";
import { PLATFORM_CAPABILITIES } from "../data/platformCapabilities";

export default function PlatformAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative mt-24 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-[#B11226] text-center mb-4">
        Platform Capabilities
      </h2>

      <p className="text-center text-[#C9A5AA] max-w-3xl mx-auto mb-12">
        CYCOP continuously analyzes your attack surface, actively tests for real
        vulnerabilities, and prioritizes risk using intelligent scoring.
      </p>

      <div className="space-y-4">
        {PLATFORM_CAPABILITIES.map((capability, index) => (
          <div
            key={index}
            className="border border-[#5C1212] rounded-xl
                       bg-gradient-to-br from-[#2a0f14] to-[#140508]
                       overflow-hidden"
          >
            {/* Accordion Header */}
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-center justify-between
                         px-6 py-4 text-left
                         text-[#F2DEDE] font-semibold
                         hover:bg-[#5C1212]/30 transition"
            >
              <span>{capability.title}</span>

              <span
                className={`transform transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {/* Accordion Body */}
            {openIndex === index && (
              <div className="px-6 pb-5 text-sm text-[#C9A5AA] leading-relaxed">
                {capability.description}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
