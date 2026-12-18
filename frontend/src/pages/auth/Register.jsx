
import { useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    password: "",
    blood_group: "",
    address: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      console.log(formData);
      const response = await API.post("/auth/register", formData);

      alert("Registration successful!");
      console.log(response.data);
      navigate("/login");

    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  const inputStyle =
    "w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-[#01060C] outline-none focus:border-[#3C6087] transition placeholder:text-gray-400";

  const labelStyle =
    "block text-sm font-medium text-gray-700 mb-2";

  return (
    <div className="min-h-screen bg-[#F3F5F8] flex items-center justify-center p-4 py-8">

      <div className="w-full max-w-2xl bg-white border border-gray-200 rounded-xl p-6 sm:p-9">

        {/* Header */}
        <div className="text-center mb-8">

          <div className="w-12 h-12 bg-[#3C6087] rounded-lg flex items-center justify-center mx-auto mb-3">
            <span className="text-white text-2xl font-bold">M</span>
          </div>

          <h1 className="text-2xl font-bold text-[#01060C]">
            MediCare
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Patient Case Management
          </p>

          <h2 className="text-xl font-semibold text-[#01060C] mt-7">
            Create Your Account
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Fill in your details to register.
          </p>

        </div>

        <form onSubmit={handleRegister}>

          {/* Personal Information */}
          <div className="mb-7">

            <h3 className="text-base font-semibold text-[#01060C] mb-5 pb-3 border-b border-gray-100">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div>
                <label className={labelStyle}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Enter your age"
                  required
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                  className={inputStyle}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className={labelStyle}>Blood Group</label>
                <select
                  name="blood_group"
                  value={formData.blood_group}
                  onChange={handleChange}
                  required
                  className={inputStyle}
                >
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className={labelStyle}>Address</label>
                <input
                  type="text"
                  name="address"
                  placeholder="Enter your full address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className={inputStyle}
                />
              </div>

            </div>
          </div>

          {/* Account Security */}
          <div className="mb-7">

            <h3 className="text-base font-semibold text-[#01060C] mb-5 pb-3 border-b border-gray-100">
              Account Security
            </h3>

            <div>
              <label className={labelStyle}>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                required
                className={inputStyle}
              />
            </div>

          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#3C6087] hover:bg-[#304F70] text-white font-semibold py-3 rounded-lg transition"
          >
            Create Account
          </button>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-[#3C6087] font-semibold hover:underline"
            >
              Login
            </a>
          </p>

        </form>
      </div>

      <p className="absolute bottom-3 text-center text-xs text-gray-400">
        © MediCare · Patient Case Management System
      </p>

    </div>
  );
}

export default Register;
