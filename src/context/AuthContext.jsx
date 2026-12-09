import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyStudent = async () => {
      const token = localStorage.getItem("studentToken");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/student/me");

        const data = response.data;

        setStudent(
          data.student || data.user || data.data?.student || data.data || data,
        );
      } catch (error) {
        localStorage.removeItem("studentToken");
        setStudent(null);
      } finally {
        setLoading(false);
      }
    };

    verifyStudent();
  }, []);

  const login = (token, studentData = null) => {
    localStorage.setItem("studentToken", token);
    setStudent(studentData);
  };

  const logout = async () => {
    try {
      await api.post("/auth/student/logout");
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      localStorage.removeItem("studentToken");
      setStudent(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        student,
        loading,
        isAuthenticated: Boolean(student),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
