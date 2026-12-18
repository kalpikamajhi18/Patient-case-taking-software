
function Navbar({ role }) {
  return (
    <nav className="h-[72px] bg-[#081322] border-b border-[#26384B] flex items-center justify-between px-6 md:px-8 sticky top-0 z-50">

      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#3C6087] rounded-lg flex items-center justify-center text-white font-bold text-xl">
          P
        </div>

        <div>
          <h1 className="text-lg font-semibold text-white tracking-wide">
            MediCare
          </h1>
          <p className="text-xs text-gray-400">
            Patient Case Taking Software
          </p>
        </div>
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-white capitalize">
            {role}
          </p>
          <p className="text-xs text-gray-400">
            Welcome back!
          </p>
        </div>

        <div className="w-10 h-10 rounded-full bg-[#3C6087]/20 border border-[#3C6087] text-[#8EAFD2] flex items-center justify-center font-semibold">
          {role.charAt(0)}
        </div>
      </div>

    </nav>
  );
}

export default Navbar;
