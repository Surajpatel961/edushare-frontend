import { jwtDecode } from "jwt-decode";
import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRole, requireApproved = false }) {
  try {
    const token = localStorage.getItem("token");

    // 1. Not logged in -> send to login
    if (!token) {
      return <Navigate to="/login" replace />;
    }

    const decoded = jwtDecode(token);

    // 2. Token Expired -> clear and send to login
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("approvalStatus");
      return <Navigate to="/login" replace />;
    }

    // 3. Wrong Role -> send to login
    if (decoded.role !== allowedRole) {
      return <Navigate to="/login" replace />;
    }

    // 4. Faculty Approval Gate
    if (allowedRole === "faculty" && requireApproved) {
      // Find approval status from all possible sources
      let status = decoded.approvalStatus || localStorage.getItem("approvalStatus");

      if (!status) {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          try {
            status = JSON.parse(storedUser)?.approvalStatus;
          } catch {
            status = null;
          }
        }
      }

      // STRICT CHECK: If NOT explicitly "approved", redirect to /faculty/pending
      if (status !== "approved") {
        return <Navigate to="/faculty/pending" replace />;
      }
    }

    return children;
  } catch (error) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("approvalStatus");
    return <Navigate to="/login" replace />;
  }
}

export default ProtectedRoute;
