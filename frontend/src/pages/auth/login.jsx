import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // TEMP AUTH (replace with backend later)
    setTimeout(() => {
      if (!email || !password) {
        setError("Email and password are required");
        setLoading(false);
        return;
      }

      navigate("/dashboard");
    }, 500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-xl p-6 space-y-4"
    >
      <h2 className="text-xl font-semibold text-center text-gray-800">
        Sign in to CYCOP
      </h2>

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="w-full border border-gray-300 p-2 rounded
                   focus:outline-none focus:border-[#B11226]"
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        className="w-full border border-gray-300 p-2 rounded
                   focus:outline-none focus:border-[#B11226]"
      />

      {error && (
        <p className="text-sm text-red-600 text-center">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-[#B11226] to-[#8B1538]
                   text-white py-2 rounded font-semibold
                   hover:opacity-90 disabled:opacity-50"
      >
        {loading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
