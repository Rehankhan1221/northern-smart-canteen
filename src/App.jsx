import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import ScrollToTop from "./components/ScrollToTop";
import PageTransition from "./components/PageTransition";
import StudentLayout from "./components/StudentLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/student/Home";
import Menu from "./pages/student/Menu";
import TodayDeals from "./pages/student/TodayDeals";
import Cart from "./pages/student/Cart";
import Checkout from "./pages/student/Checkout";
import Orders from "./pages/student/Orders";
import Login from "./pages/student/Login";
import Register from "./pages/student/Register";
import Profile from "./pages/student/Profile";

import Welcome from "./pages/Welcome";
import StaffLogin from "./pages/admin/StaffLogin";
import Dashboard from "./pages/admin/Dashboard";
import AdminOrders from "./pages/admin/Orders";
import AdminProducts from "./pages/admin/Products";
import Staff from "./pages/admin/Staff";
import Settings from "./pages/admin/Settings";
import ProtectedRoute from "./components/ProtectedRoute";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Welcome */}
          <Route
            path="/"
            element={
              <PageTransition>
                <Welcome />
              </PageTransition>
            }
          />

          {/* Student Routes */}
          <Route element={<ProtectedRoute role="student" />}>
            <Route element={<StudentLayout />}>
              <Route
                path="/home"
                element={
                  <PageTransition>
                    <Home />
                  </PageTransition>
                }
              />
              <Route
                path="/menu"
                element={
                  <PageTransition>
                    <Menu />
                  </PageTransition>
                }
              />
              <Route
                path="/today-deals"
                element={
                  <PageTransition>
                    <TodayDeals />
                  </PageTransition>
                }
              />
              <Route
                path="/cart"
                element={
                  <PageTransition>
                    <Cart />
                  </PageTransition>
                }
              />
              <Route
                path="/checkout"
                element={
                  <PageTransition>
                    <Checkout />
                  </PageTransition>
                }
              />
              <Route
                path="/orders"
                element={
                  <PageTransition>
                    <Orders />
                  </PageTransition>
                }
              />
              <Route
                path="/profile"
                element={
                  <PageTransition>
                    <Profile />
                  </PageTransition>
                }
              />
            </Route>
          </Route>

          {/* Public Authentication Routes */}
          <Route
            path="/login"
            element={
              <PageTransition>
                <Login />
              </PageTransition>
            }
          />
          <Route
            path="/register"
            element={
              <PageTransition>
                <Register />
              </PageTransition>
            }
          />
          <Route
            path="/staff-login"
            element={
              <PageTransition>
                <StaffLogin />
              </PageTransition>
            }
          />

          {/* Staff + Admin Routes */}
          <Route element={<ProtectedRoute role="staff" />}>
            <Route element={<AdminLayout />}>
              <Route
                path="/admin"
                element={
                  <PageTransition>
                    <Dashboard />
                  </PageTransition>
                }
              />
              <Route
                path="/admin/orders"
                element={
                  <PageTransition>
                    <AdminOrders />
                  </PageTransition>
                }
              />
            </Route>
          </Route>

          {/* Admin-Only Routes */}
          <Route element={<ProtectedRoute role="admin" />}>
            <Route element={<AdminLayout />}>
              <Route
                path="/admin/products"
                element={
                  <PageTransition>
                    <AdminProducts />
                  </PageTransition>
                }
              />
              <Route
                path="/admin/staff"
                element={
                  <PageTransition>
                    <Staff />
                  </PageTransition>
                }
              />
              <Route
                path="/admin/settings"
                element={
                  <PageTransition>
                    <Settings />
                  </PageTransition>
                }
              />
            </Route>
          </Route>
        </Routes>
      </AnimatePresence>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <AnimatedRoutes />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
