import { useState } from "react";
import { PLATFORM_CAPABILITIES } from "../data/platformCapabilities";
import { PLATFORM_ACCORDION } from "../data/platformAccordionInfo";

export default function PlatformCapabilities() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="relative mt-24 px-6 max-w-7xl mx-auto">

      {/* ================= HEADER ================= */}

        <h2 className="text-center text-3xl sm:text-4xl font-semibold text-red-600 mb-6">
          WHAT WE PROVIDE?
        </h2>

        {/* ================= CAPABILITY CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {PLATFORM_CAPABILITIES.map((capability, index) => (
          <div
            key={index}
            className="rounded-xl p-6 bg-gradient-to-br from-[#2a0f14] to-[#140508]
                       border border-red-900/30 hover:border-red-500/50
                       transition hover:shadow-lg hover:shadow-red-900/20"
          >
            <h3 className="text-lg font-semibold text-red-300 mb-2">
              {capability.title}
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {capability.description}
            </p>
          </div>
        ))}
      </div>

      
    </section>
  );
}
