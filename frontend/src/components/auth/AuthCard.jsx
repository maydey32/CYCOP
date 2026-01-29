import Login from "../auth/Login";

export default function AuthCard() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
      <h3 className="text-xl font-semibold mb-4">
        Sign In to CYCOP
      </h3>

      <Login />

      <p className="text-xs text-gray-500 mt-3">
        Secure authentication • SOC-ready
      </p>
    </div>
  );
}
