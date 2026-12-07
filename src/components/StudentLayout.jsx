import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Utensils,
  ClipboardList,
  UserRound,
  Info,
  ArrowLeft,
} from "lucide-react";

function StudentLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: "Home", icon: Home, path: "/home" },
    { label: "Menu", icon: Utensils, path: "/menu" },
    { label: "Orders", icon: ClipboardList, path: "/orders" },
    { label: "Profile", icon: UserRound, path: "/profile" },
    { label: "About", icon: Info, path: "/home#about" },
  ];

  const isActive = (path) => {
    if (path === "/home#about") {
      return location.pathname === "/home" && location.hash === "#about";
    }

    return location.pathname === path;
  };

  const handleBack = () => {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/home");
    }
  };

  return (
    <>
      {location.pathname !== "/home" && (
        <button
          onClick={handleBack}
          aria-label="Go back"
          className="fixed left-4 top-20 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-black shadow-md transition hover:bg-gray-100"
        >
          <ArrowLeft size={20} />
        </button>
      )}

      <div className="pb-20 md:pb-0">
        <Outlet />
      </div>

      <nav className="fixed bottom-0 left-0 z-50 grid w-full grid-cols-5 border-t border-gray-200 bg-white px-1 py-3 shadow-[0_-4px_18px_rgba(0,0,0,0.05)] md:hidden">
        {navLinks.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);

          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex flex-col items-center gap-1 text-[9px] font-semibold transition sm:text-[10px] ${
                active ? "text-black" : "text-gray-400 hover:text-black"
              }`}
            >
              <Icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

export default StudentLayout;
