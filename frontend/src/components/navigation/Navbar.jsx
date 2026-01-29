import NavItem from "./NavItem";

export default function Navbar() {
  return (
    <nav
      className="
        sticky top-0 z-50
        bg-gradient-to-r from-[#2a0a0f] via-[#5c1212] to-[#2a0a0f]
        border-b border-red-900/40
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-xl font-extrabold tracking-wide text-red-400">
          CYCOP
        </div>

        {/* Center nav */}
        <div className="hidden md:flex items-center gap-6">
          <NavItem label="Platform" />
          <NavItem label="Features" />
          <NavItem label="Resources" />
        </div>

        {/* CTA */}
        <button
          className="
            bg-gradient-to-r from-[#b11226] via-[#8b1538] to-[#5a1b6b]
            text-white px-4 py-2 rounded-lg text-sm font-semibold
            hover:opacity-90 transition
          "
        >
          Launch Trial
        </button>
      </div>
    </nav>
  );
}
