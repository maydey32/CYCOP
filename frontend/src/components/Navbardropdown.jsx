export default function NavbarDropdown({ title, items }) {
  return (
    <div
      className="absolute top-full left-0 mt-3 w-80
                 bg-gradient-to-br from-[#2a0f14] via-[#3b1218] to-[#1a0b12]
                 text-[#f2dede]
                 rounded-xl shadow-2xl border border-[#5a1b2d]/60
                 p-5 z-50"
    >
      <h4 className="text-sm font-semibold mb-3 tracking-wide
                     bg-gradient-to-r from-[#b11226] via-[#8b1538] to-[#5a1b6b]
                     bg-clip-text text-transparent">
        {title}
      </h4>

      <ul className="space-y-2 text-sm leading-relaxed">
        {items.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
