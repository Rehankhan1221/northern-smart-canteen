import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  Utensils,
  Users,
  Settings,
  LogOut,
} from "lucide-react";

function AdminLayout() {
  const navigate = useNavigate();

  const navLinks = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Orders", path: "/admin/orders", icon: ShoppingBag },
    { name: "Products", path: "/admin/products", icon: Utensils },
    { name: "Staff", path: "/admin/staff", icon: Users },
    { name: "Settings", path: "/admin/settings", icon: Settings },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("staffToken");
    navigate("/", { replace: true });
  };

  const isActive = (path, currentPath) => {
    if (path === "/admin") return currentPath === "/admin";
    return currentPath.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 md:flex">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-black p-6 text-white md:flex">
        <div className="mb-10">
          <h1 className="text-xl font-bold">Northern University</h1>
          <p className="mt-1 text-sm text-gray-400">Smart Canteen Admin</p>
        </div>

        <nav className="flex-1 space-y-2">
          {navLinks.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/admin"}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                    isActive
                      ? "bg-white text-black"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-6 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-400 transition hover:bg-red-500/10"
        >
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      {/* Page Content */}
      <div className="min-w-0 flex-1 pb-24 md:pb-0">
        <Outlet />
      </div>

      {/* Mobile Bottom Navbar */}
      <nav className="fixed bottom-0 left-0 z-50 grid w-full grid-cols-5 border-t border-gray-200 bg-white px-1 py-3 shadow-[0_-4px_18px_rgba(0,0,0,0.06)] md:hidden">
        {navLinks.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition ${
                  isActive ? "text-black" : "text-gray-400"
                }`
              }
            >
              <Icon size={21} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export default AdminLayout;
