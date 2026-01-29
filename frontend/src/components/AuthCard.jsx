export default function AuthCard() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
      <h3 className="text-xl font-semibold mb-4">
        Get Started
      </h3>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <input className="border p-2 rounded" placeholder="First Name" />
        <input className="border p-2 rounded" placeholder="Last Name" />
      </div>

      <input
        className="border p-2 rounded w-full mb-4"
        placeholder="Business Email"
      />

      <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-2 rounded font-semibold">
        Start Assessment
      </button>

      <p className="text-xs text-gray-500 mt-3">
        By signing up, you agree to responsible usage and lab-only testing.
      </p>
    </div>
  );
}
