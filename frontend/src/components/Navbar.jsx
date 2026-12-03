function Navbar({ role }) {
  return (
    <nav className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-50">

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
          P
        </div>

        <div>
          <h1 className="text-lg font-bold text-gray-800">
            MediCare
          </h1>
          <p className="text-xs text-gray-500">
            Patient Case Taking Software
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-gray-800">
            {role}
          </p>
          <p className="text-xs text-gray-500">
            Welcome back!
          </p>
        </div>

        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
          {role.charAt(0)}
        </div>
      </div>

    </nav>
  );
}

export default Navbar;