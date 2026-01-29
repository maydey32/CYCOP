export default function Register() {
  return (
    <form className="space-y-4">
      <div>
        <label className="block text-xs text-gray-300 mb-1">Full Name</label>
        <input
          type="text"
          placeholder="John Doe"
          className="w-full px-4 py-2 rounded-lg bg-black/40 border border-white/10
                     text-white placeholder-gray-400 focus:outline-none
                     focus:border-red-500"
        />
      </div>

      <div>
        <label className="block text-xs text-gray-300 mb-1">Email</label>
        <input
          type="email"
          placeholder="you@company.com"
          className="w-full px-4 py-2 rounded-lg bg-black/40 border border-white/10
                     text-white placeholder-gray-400 focus:outline-none
                     focus:border-red-500"
        />
      </div>

      <div>
        <label className="block text-xs text-gray-300 mb-1">Password</label>
        <input
          type="password"
          placeholder="Create a strong password"
          className="w-full px-4 py-2 rounded-lg bg-black/40 border border-white/10
                     text-white placeholder-gray-400 focus:outline-none
                     focus:border-red-500"
        />
      </div>

      <button
        type="submit"
        className="w-full mt-2 bg-gradient-to-r from-red-600 to-rose-700
                   text-white py-2 rounded-lg font-semibold hover:opacity-90"
      >
        Create Account
      </button>

      <p className="text-xs text-center text-gray-400 mt-3">
        One free trial scan included
      </p>
    </form>
  );
}
