import { ChefHat, MapPin, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="mt-12 bg-black text-white">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-12 sm:grid-cols-2 md:grid-cols-3 md:px-10">
        {/* BRAND */}
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-black">
              <ChefHat size={25} />
            </div>
            <div>
              <h2 className="text-lg font-extrabold">Northern University</h2>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-gray-400">
                Smart Canteen
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-xs text-sm leading-6 text-gray-400">
            Order your favourite campus food easily. Order, track and enjoy!
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-wider">
            Quick Links
          </h3>

          <div className="flex flex-col items-start gap-3 text-sm text-gray-400">
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <Link to="/menu" className="transition hover:text-white">
              Menu
            </Link>
            <Link to="/orders" className="transition hover:text-white">
              Track Order
            </Link>
            <Link to="/login" className="transition hover:text-white">
              Login
            </Link>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-wider">
            Contact Information
          </h3>

          <div className="flex flex-col gap-4 text-sm text-gray-400">
            <p className="flex items-center gap-3">
              <MapPin size={17} /> Northern University, Nowshera
            </p>
            <p className="flex items-center gap-3">
              <Mail size={17} /> University Canteen
            </p>
            <p className="flex items-center gap-3">
              <Phone size={17} /> Campus Support
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Northern University Smart Canteen. All
        rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
