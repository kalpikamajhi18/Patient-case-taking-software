import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Sidebar({ role }) {

  const patientLinks = [
    { name: "Dashboard", path: "/patient/dashboard", icon: "🏠" },
    { name: "My Profile", path: "/patient/profile", icon: "👤" },
     { name: "Submit Case", path: "/patient/case-form", icon: "👤" },
    { name: "Medical History", path: "/patient/medical-history", icon: "📋" },
    { name: "Treatment History", path: "/patient/treatment-history", icon: "💊" },
  ];

  const doctorLinks = [
    { name: "Dashboard", path: "/doctor/dashboard", icon: "🏠" },
    { name: "Patient List", path: "/doctor/patients", icon: "👥" },
  ];

  const links = role === "Doctor" ? doctorLinks : patientLinks;

  console.log("sidebar role:", role)
  const {logout} = useContext(AuthContext)

  return (
    <aside className="w-64 min-h-[calc(100vh-64px)] bg-white border-r border-gray-200 p-5">

      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-5">
        Main Menu
      </p>

      <div className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              }`
            }
          >
            <span>{link.icon}</span>
            {link.name}
          </NavLink>
        ))}
      </div>
      <button onClick={logout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition text-gray-600 hover:bg-blue-50 hover:text-blue-600">Logout</button>

    </aside>
  );
}

export default Sidebar;