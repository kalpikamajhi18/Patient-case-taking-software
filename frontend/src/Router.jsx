import { createBrowserRouter } from "react-router-dom";
import PatientLayout from "./components/layouts/PatientLayout";
import Pdashboard from "./pages/patient/Pdashboard";
import DoctorLayout from "./components/layouts/DoctorLayout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Pprofile from "./pages/patient/Pprofile";
import CaseForm from "./pages/patient/CaseForm";
import MedicalHistory from "./pages/patient/MedicalHistory";
import TreatmentHistory from "./pages/patient/TreatmentHistory";
import Ddashboard from "./pages/doctor/Ddashboard";
import PatientList from "./pages/doctor/PatientList";
import PatientDetails from "./pages/doctor/PatientDetails";
import Prescription from "./pages/doctor/Prescription";
import ProtectedRoutes from "./components/ProtectedRoutes";

const router = createBrowserRouter([
  {
    path: "/",
    element: <h1>Patient Case Taking Software</h1>,
  },
  {
    path: "/login",
    element: <Login/>,
  },
  {
    path: "/register",
    element: <Register/>,
  },
  // {
  //   path: "/patient-dashboard",
  //   element: <h1>Patient Dashboard</h1>,
  // },
     {
        path:"/Patient",
        element:<ProtectedRoutes allowedRole="patient"/>,
        children:[
            {
              element:<PatientLayout/>,
              children: [
                 {path:"dashboard", element:<Pdashboard/>},
             {path:"profile", element:<Pprofile/>},
              {path:"case-form", element:<CaseForm/>},
               {path:"medical-history", element:<MedicalHistory/>},
                {path:"treatment-history", element:<TreatmentHistory/>},
          
              ]
            }
        ]
    },
  {
    path: "/doctor",
    element: <ProtectedRoutes allowedRole="doctor"/>,
    children: [
       {
        element: <DoctorLayout/>,
        children: [
          {path:"dashboard", element:<Ddashboard/>},
        {path:"patients", element:<PatientList/>},
         {path:"patients/:id", element:<PatientDetails/>},
          {path:"prescription/:id", element:<Prescription/>},
        ]
       }
    ]
  },
]);

export default router;