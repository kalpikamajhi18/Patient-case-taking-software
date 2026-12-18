
import { useState, useContext } from "react";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [role, setRole] = useState("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/auth/login", {
        email,
        password
      });

      console.log(response.data);
      alert("Login successful!");

      const { token, user } = response.data;
      login(user, token);

      if (user.role === "doctor") {
        navigate("/doctor/dashboard");
      } else {
        navigate("/patient/dashboard");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F5F8] flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl p-6 sm:p-9">

        {/* Logo and Heading */}
        <div className="text-center mb-8">

          <div className="w-12 h-12 bg-[#3C6087] rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl font-bold">M</span>
          </div>

          <h1 className="text-2xl font-bold text-[#01060C]">
            MediCare
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Patient Case Management
          </p>

          <div className="mt-7">
            <h2 className="text-xl font-semibold text-[#01060C]">
              Welcome Back
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              Sign in to access your account.
            </p>
          </div>

        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin}>

          {/* Role */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Login As
            </label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#3C6087] transition"
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              placeholder="Enter your email"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#3C6087] transition placeholder:text-gray-400"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              placeholder="Enter your password"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#3C6087] transition placeholder:text-gray-400"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#3C6087] hover:bg-[#304F70] text-white font-semibold py-3 rounded-lg transition"
          >
            Sign In
          </button>

        </form>

        {/* Register Link */}
        <div className="mt-7 text-center border-t border-gray-100 pt-5">
          <p className="text-sm text-gray-500">
            Don't have an account?{" "}
            <a
              href="/register"
              className="text-[#3C6087] font-semibold hover:underline"
            >
              Create Account
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;
