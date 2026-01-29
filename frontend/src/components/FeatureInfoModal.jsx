export default function FeatureInfoModal({ feature, onClose }) {
  if (!feature) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative max-w-lg w-full bg-gradient-to-br 
                      from-[#2a0f14] via-[#3b1218] to-[#1a0b12]
                      text-[#f2dede] rounded-xl p-6 shadow-2xl z-10">

        <h3 className="text-xl font-extrabold mb-4 
                       bg-gradient-to-r from-[#b11226] via-[#8b1538] to-[#5a1b6b]
                       bg-clip-text text-transparent">
          {feature.title}
        </h3>

        <ul className="space-y-3 text-sm leading-relaxed">
          {feature.content.map((line, i) => (
            <li key={i}>• {line}</li>
          ))}
        </ul>

        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="text-sm px-4 py-2 rounded-md
                       bg-white/10 hover:bg-white/20 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
