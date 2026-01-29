import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import PlatformAccordion from "../components/PlatformAccordion";
import FeatureGrid from "../components/featuregrid";
import FooterCTA from "../components/footerCTA";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <section className="relative min-h-screen bg-gradient-to-b from-[#3a0a0a] via-[#5c1212] to-[#1a0b12] overflow-hidden">

        {/* Background blobs (NON-interactive) */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#7a1a1a]/30 rounded-full blur-3xl"></div>
          <div className="absolute top-40 -right-32 w-96 h-96 bg-[#6a1b3a]/25 rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-[#B11226] via-[#8B1538] to-[#5A1B6B]
                               bg-clip-text text-transparent tracking-wide">
                CY-COP
              </span>
              <br />
              <span className="text-[#F2DEDE] text-2xl md:text-3xl font-medium">
                Intelligent Security Assessment Platform
              </span>
            </h1>

            <p className="text-[#C9A5AA] text-lg leading-relaxed max-w-xl mb-8">
              CY-COP actively simulates real-world attack scenarios to uncover
              vulnerabilities, misconfigurations, and logic flaws — combining
              automated testing with ML-driven risk analysis.
            </p>

            <button
              onClick={() => navigate("/login")}
              className="bg-gradient-to-r from-[#B11226] to-[#8B1538]
                         text-white px-7 py-3 rounded-lg font-semibold
                         hover:opacity-90 transition"
            >
              Start Trial Assessment
            </button>

            <p className="mt-3 text-xs text-[#C9A5AA]">
              Free limited assessment • Lab & ethical use only
            </p>
          </div>

          {/* Right visual placeholder */}
          <div className="hidden md:block h-96 rounded-xl
                          bg-gradient-to-br from-[#2a0f14] to-[#140508]
                          border border-[#5C1212]">
          </div>
        </div>
      </section>

      <PlatformAccordion />
      <FeatureGrid />
      <FooterCTA />
    </>
  );
}
