import { useState } from "react";
import NavbarDropdown from "./Navbardropdown";
import { NAVBAR_INFO } from "../data/navbarInfo";

function NavItem({ label, data }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="text-sm font-medium text-[#f2dede] hover:text-white transition"
      >
        {label}
      </button>

      {open && (
        <NavbarDropdown
          title={data.title}
          items={data.items}
        />
      )}
    </div>
  );
}

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#2b0f14] via-[#4a141c] to-[#2b0f14] backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <div className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-red-400 via-rose-300 to-red-500 bg-clip-text text-transparent">
          CYCOP
        </div>

        {/* NAV ITEMS */}
        <div className="flex gap-8">
          {Object.entries(NAVBAR_INFO).map(([key, value]) => (
            <NavItem key={key} label={key} data={value} />
          ))}
        </div>

        {/* CTA */}
        <button className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 text-white text-sm font-semibold hover:opacity-90 transition">
          Launch Trial
        </button>
      </div>
    </nav>
  );
}
