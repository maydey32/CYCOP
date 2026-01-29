export default function SidebarNav() {
  return (
    <aside
      className="
        w-64 min-h-screen
        bg-gradient-to-b from-[#140508] to-[#2a0f14]
        border-r border-red-900/30
        px-6 py-8
      "
    >
      {/* Logo */}
      <div className="text-2xl font-extrabold text-red-400 mb-10">
        CYCOP
      </div>

      {/* Navigation */}
      <nav className="space-y-4">
        <SidebarItem label="Dashboard" />
        <SidebarItem label="Scans" />
        <SidebarItem label="Scan History" />
        <SidebarItem label="Analysis" />
        <SidebarItem label="Reports" />
        <SidebarItem label="Settings" />
      </nav>
    </aside>
  );
}

function SidebarItem({ label }) {
  return (
    <button
      className="
        w-full text-left px-4 py-2 rounded-md
        text-sm font-medium text-[#f2dede]/80
        hover:bg-[#3a0a0a]/60 hover:text-white
        transition
      "
    >
      {label}
    </button>
  );
}
