import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";

function PatientLayout() {
  return (
   <div>
  <Navbar role="Patient" />

  <div className="flex">
    <Sidebar role="Patient" />

    <main className="flex-1 min-w-0 bg-gray-50">
      <Outlet />
    </main>
  </div>
</div>
  );
}

export default PatientLayout;