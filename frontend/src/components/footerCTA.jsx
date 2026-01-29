export default function FooterCTA() {
  return (
    <footer className="bg-blue-900 text-white py-16">
      <div className="max-w-5xl mx-auto text-center px-6">
        <h2 className="text-2xl font-semibold mb-4">
          Ready to assess your security posture?
        </h2>
        <p className="text-sm text-blue-200 mb-6">
          Start with scoped, responsible, intelligent testing.
        </p>
        <footer className="bg-[#1a0b12] text-[#f2dede] py-16">
  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

    {/* Brand */}
    <div>
      <h3 className="text-xl font-extrabold tracking-widest bg-gradient-to-r
                     from-[#b11226] via-[#8b1538] to-[#5a1b6b]
                     bg-clip-text text-transparent mb-3">
        CYCOP
      </h3>
      <p className="text-sm text-[#e6cfd6] leading-relaxed">
        Intelligent security assessment platform designed for
        responsible, scoped, and real-world testing.
      </p>
    </div>

    {/* Platform */}
    <div>
      <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider text-[#f5dede]">
        Platform
      </h4>
      <ul className="space-y-2 text-sm text-[#e6cfd6]">
        <li>How It Works</li>
        <li>Trial Assessment</li>
        <li>Security & Safeguards</li>
        <li>Reporting</li>
      </ul>
    </div>

    {/* Legal / Trust */}
    <div>
      <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider text-[#f5dede]">
        Trust & Compliance
      </h4>
      <ul className="space-y-2 text-sm text-[#e6cfd6]">
        <li>Responsible Use Policy</li>
        <li>Privacy</li>
        <li>Terms of Service</li>
        <li>Contact</li>
      </ul>
    </div>

  </div>

  <div className="text-center text-xs text-[#cbb3bb] mt-12">
    © {new Date().getFullYear()} CYCOP. All rights reserved.
  </div>
</footer>

      </div>
    </footer>
  );
}
