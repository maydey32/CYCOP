export default function Topbar() {
  return (
    <header className="h-14 flex items-center justify-between px-6
                       border-b border-white/10 bg-[#0b0f1a]">
      {/* Left: Context */}
      <div className="text-sm text-gray-400">
        Environment: <span className="text-white">Lab / Authorized</span>
      </div>

      {/* Right: User actions */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-300">
          Mayank Pandey
        </span>

        <button
          className="text-sm text-rose-400 hover:underline"
          onClick={() => {
            // later: clear auth + redirect
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
