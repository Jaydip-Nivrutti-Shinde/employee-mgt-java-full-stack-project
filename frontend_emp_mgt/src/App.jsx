import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NavbarComp from "./components/NavbarComp";
import AddEmployee from "./pages/AddEmployee";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import UpdateEmployee from "./pages/UpdateEmployee";
import ViewEmployee from "./pages/ViewEmployee";
import { AuthProvider, useAuth } from "./services/AuthProvider";

function ProtectedRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <NavbarComp />
      <main className="app-main">
        <Routes>
          <Route path="/register" element={<Registration />} />
          <Route path="/login" element={<Login />} />
          <Route element={isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />}>
            <Route path="/" element={<ViewEmployee />} />
            <Route path="/addEmp" element={<AddEmployee />} />
            <Route path="/updateEmp/:eid" element={<UpdateEmployee />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ProtectedRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
