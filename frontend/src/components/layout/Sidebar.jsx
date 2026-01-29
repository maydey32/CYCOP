import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Scan,
  ShieldAlert,
  FileText,
  BarChart3,
  Settings
} from "lucide-react";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Scans", path: "/scans", icon: Scan },
  { name: "Findings", path: "/findings", icon: ShieldAlert },
  { name: "Reports", path: "/reports", icon: FileText },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
  { name: "Settings", path: "/settings", icon: Settings }
];

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 bg-[#0e1424] border-r border-white/5">
      
      {/* Logo */}
      <div className="h-16 px-6 flex items-center text-lg font-semibold">
        CyCop
      </div>

      {/* Nav */}
      <nav className="px-3 space-y-1">
        {navItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end
            className={({ isActive }) =>
              `
              flex items-center gap-3 px-4 py-2.5 rounded-lg
              text-sm transition
              ${
                isActive
                  ? "bg-blue-600/15 text-blue-400"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }
            `
            }
          >
            <Icon size={18} />
            {name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
