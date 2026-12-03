import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <h1>Patient Case Taking Software</h1>,
  },
  {
    path: "/login",
    element: <h1>Login Page</h1>,
  },
  {
    path: "/register",
    element: <h1>Register Page</h1>,
  },
  {
    path: "/patient-dashboard",
    element: <h1>Patient Dashboard</h1>,
  },
  {
    path: "/doctor-dashboard",
    element: <h1>Doctor Dashboard</h1>,
  },
]);

export default router;