import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function ProtectedRoute({ role = "student" }) {
  const { isAuthenticated, loading: studentLoading } = useAuth();
  const location = useLocation();

  const [staffLoading, setStaffLoading] = useState(true);
  const [staffUser, setStaffUser] = useState(null);

  useEffect(() => {
    if (role === "student") return;

    let active = true;

    const verifyStaff = async () => {
      const token = localStorage.getItem("staffToken");

      if (!token) {
        if (active) {
          setStaffUser(null);
          setStaffLoading(false);
        }
        return;
      }

      try {
        const response = await api.get("/auth/staff/me", {
          authRole: "staff",
        });

        const data = response.data;
        const currentStaff =
          data.staff || data.user || data.data?.staff || data.data || data;

        if (active) {
          setStaffUser(currentStaff);
        }
      } catch (error) {
        localStorage.removeItem("staffToken");
        localStorage.removeItem("staffUser");

        if (active) {
          setStaffUser(null);
        }
      } finally {
        if (active) {
          setStaffLoading(false);
        }
      }
    };

    verifyStaff();

    return () => {
      active = false;
    };
  }, [role]);

  // Student protection
  if (role === "student") {
    if (studentLoading) {
      return (
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-gray-600">Checking authentication...</p>
        </div>
      );
    }

    if (!isAuthenticated) {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return <Outlet />;
  }

  // Staff/Admin protection
  if (staffLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">Checking authentication...</p>
      </div>
    );
  }

  if (!staffUser) {
    return <Navigate to="/staff-login" replace />;
  }

  // Admin-only protection
  if (role === "admin" && staffUser.role !== "admin") {
    return <Navigate to="/admin" replace />;
  }

  // Staff and Admin access
  if (role === "staff" && !["admin", "staff"].includes(staffUser.role)) {
    return <Navigate to="/staff-login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
