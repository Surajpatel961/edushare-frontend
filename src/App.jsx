import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import StudentDashboard from "./pages/student/Dashboard";
import AdminDashboard from "./pages/admin/Dashboard";
import FacultyDashboard from "./pages/faculty/Dashboard";
import FacultyPending from "./pages/faculty/Pending";
import Footer from "./components/Footer";

function App() {
  const location = useLocation();
  const currentPath = location.pathname.toLowerCase();

  // Hide Navbar & Footer on auth pages regardless of casing
  const hideOut = currentPath === "/login" || currentPath === "/register";

  return (
    <>
      {!hideOut && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Dashboard Routes */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/faculty/dashboard"
          element={
            <ProtectedRoute allowedRole="faculty" requireApproved={true}>
              <FacultyDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/faculty/pending"
          element={
            <ProtectedRoute allowedRole="faculty">
              <FacultyPending />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Fallback route: redirects any unknown URL safely to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!hideOut && <Footer />}
    </>
  );
}

export default App;
