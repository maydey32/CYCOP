export default function NavItem({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="
        text-sm font-medium text-[#f2dede]/80
        hover:text-white transition
        px-2 py-1
      "
    >
      {label}
    </button>
  );
}
