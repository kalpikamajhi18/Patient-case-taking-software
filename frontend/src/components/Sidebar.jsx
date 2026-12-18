
import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Sidebar({ role }) {

  const patientLinks = [
    { name: "Dashboard", path: "/patient/dashboard", icon: "🏠" },
    { name: "My Profile", path: "/patient/profile", icon: "👤" },
    { name: "Submit Case", path: "/patient/case-form", icon: "📝" },
    { name: "Medical History", path: "/patient/medical-history", icon: "📋" },
    { name: "Treatment History", path: "/patient/treatment-history", icon: "💊" },
  ];

  const doctorLinks = [
    { name: "Dashboard", path: "/doctor/dashboard", icon: "🏠" },
    { name: "Patient List", path: "/doctor/patients", icon: "👥" },
  ];

  const links = role === "Doctor" ? doctorLinks : patientLinks;

  console.log("sidebar role:", role);
  const { logout } = useContext(AuthContext);

  return (
   <aside className="fixed left-0 top-[72px] w-64 h-[calc(100vh-72px)] bg-[#081322] border-r border-[#26384B] flex flex-col px-4 py-6 overflow-y-auto">

      {/* Sidebar Header */}
      <div className="mb-9 px-3">
        <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-[2px] mb-2">
          Workspace
        </p>
        <h2 className="text-white text-lg font-semibold">
          {role} Panel
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          Manage your healthcare activities
        </p>
      </div>

      {/* Navigation */}
      <div>
        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-[1.5px] px-3 mb-3">
          Main Menu
        </p>

        <div className="space-y-1.5">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#3C6087] text-white border-l-[3px] border-white"
                    : "text-gray-400 hover:bg-[#182638] hover:text-white"
                }`
              }
            >
              <span className="text-base w-6 text-center">
                {link.icon}
              </span>
              <span>{link.name}</span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-auto pt-6 border-t border-[#26384B]">

        <div className="bg-[#111D2A] rounded-lg p-3 mb-4">
          <p className="text-xs text-gray-400">
            Logged in as
          </p>
          <p className="text-sm text-white font-medium mt-1">
            {role}
          </p>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
        >
          <span className="text-base">↪</span>
          Logout
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
