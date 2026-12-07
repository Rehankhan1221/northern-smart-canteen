import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChefHat, Lock, UserRound, ArrowLeft, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

function StaffLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(
      "Demo login successful. Backend authentication will be connected later.",
    );

    setTimeout(() => {
      navigate("/admin");
    }, 1000);
  };

  return (
    <main className="flex min-h-screen flex-col bg-white px-5 py-6">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-black p-3 text-white">
            <ChefHat size={25} />
          </div>
          <div>
            <h1 className="text-base font-black text-black">
              Northern University
            </h1>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">
              Smart Canteen
            </p>
          </div>
        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-black"
        >
          <ArrowLeft size={17} />
          Back
        </Link>
      </header>

      <section className="flex flex-1 items-center justify-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-7 shadow-xl sm:p-10"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white">
            <ShieldCheck size={34} />
          </div>

          <div className="mt-6 text-center">
            <h2 className="text-2xl font-black text-black">Staff Login</h2>
            <p className="mt-2 text-sm text-gray-500">
              Sign in to manage canteen operations.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-gray-700">
                Username
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 focus-within:border-black">
                <UserRound size={19} className="text-gray-400" />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter staff username"
                  required
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-gray-700">
                Password
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 focus-within:border-black">
                <Lock size={19} className="text-gray-400" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center rounded-full bg-black py-4 text-sm font-bold text-white transition hover:bg-gray-800"
            >
              Login to Dashboard
            </button>

            {message && (
              <p className="text-center text-xs font-medium text-green-600">
                {message}
              </p>
            )}
          </form>

          <p className="mt-7 text-center text-xs text-gray-400">
            Authorized staff access only.
          </p>
        </motion.div>
      </section>

      <footer className="border-t border-gray-100 pt-5 text-center">
        <p className="text-xs text-gray-400">
          Northern University Smart Canteen • Order • Track • Enjoy
        </p>
      </footer>
    </main>
  );
}

export default StaffLogin;
