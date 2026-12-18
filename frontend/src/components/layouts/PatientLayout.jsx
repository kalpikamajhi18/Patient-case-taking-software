import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";

function PatientLayout() {
  return (
 <div>
  <Navbar role="Patient" />

  <div className="flex">
    <Sidebar role="Patient" />

    <main className="ml-64 flex-1 min-w-0 bg-gray-50 min-h-[calc(100vh-72px)]">
      <Outlet />
    </main>
  </div>
</div>
  );
}

export default PatientLayout;