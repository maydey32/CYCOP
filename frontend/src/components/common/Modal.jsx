export default function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="bg-gradient-to-b from-[#2a0f14] to-[#140508]
                      rounded-xl w-full max-w-lg p-6 border border-red-900/40">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-red-300">{title}</h3>
          <button
            onClick={onClose}
            className="text-[#f2dede]/70 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="text-sm text-[#f2dede]/80">
          {children}
        </div>
      </div>
    </div>
  );
}
