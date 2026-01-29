export default function Button({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  className = "",
}) {
  const variants = {
    primary:
      "bg-gradient-to-r from-[#b11226] via-[#8b1538] to-[#5a1b6b] text-white",
    secondary:
      "bg-[#2a0f14] text-[#f2dede] border border-red-900/40",
    danger:
      "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-4 py-2 rounded-lg text-sm font-semibold
        transition hover:opacity-90
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}
