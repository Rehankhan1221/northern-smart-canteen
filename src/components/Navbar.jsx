import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, ChefHat } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { totalItems } = useCart();

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "Menu", path: "/menu" },
    { name: "Track Order", path: "/orders" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <header className="relative z-50 w-full border-b border-gray-100 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.06)] md:sticky md:top-0">
      <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-5 md:px-10">
        {/* LOGO */}
        <Link to="/home" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white shadow-lg transition duration-300 hover:scale-105">
            <ChefHat size={29} strokeWidth={1.8} />
          </div>

          <div>
            <h1 className="text-[17px] font-extrabold leading-tight tracking-tight">
              Northern University
            </h1>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[2px] text-gray-500">
              Smart Canteen
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `relative py-2 text-sm font-semibold transition ${
                  isActive
                    ? "text-black after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-black"
                    : "text-gray-500 transition-all duration-300 hover:-translate-y-0.5 hover:text-black"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <a
            href="/home#about"
            className="text-sm font-semibold text-gray-500 transition-all duration-300 hover:-translate-y-0.5 hover:text-black"
          >
            About
          </a>
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-5">
          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="relative rounded-full p-2 transition hover:bg-gray-100"
          >
            <ShoppingCart size={23} strokeWidth={1.9} />

            {totalItems > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-white bg-red-600 px-1 text-[9px] font-extrabold leading-none text-white shadow-md">
                {totalItems}
              </span>
            )}
          </Link>

          <Link
            to="/login"
            className="rounded-full bg-black px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-gray-800 sm:hidden"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
