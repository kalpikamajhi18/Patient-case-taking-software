import { useState } from "react";

function Login() {
  const [role, setRole] = useState("patient");

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`${role} login functionality will be added later`);
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-5">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
        
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-3">
            M
          </div>
          <h1 className="text-2xl font-bold text-gray-800">
            Welcome Back!
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Login to your MediCare account
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Login As
          </label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border border-gray-200 rounded-xl p-3 mb-5 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>

          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            required
            className="w-full border border-gray-200 rounded-xl p-3 mb-5 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            required
            className="w-full border border-gray-200 rounded-xl p-3 mb-6 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{" "}
          <a href="/register" className="text-blue-600 font-semibold">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;