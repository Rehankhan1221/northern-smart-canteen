import { useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Lock, UserRound } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useNavigate } from "react-router-dom";

function Login() {
  const [formData, setFormData] = useState({
    registrationNumber: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/home");
  };

  return (
    <>
      <Navbar />

      <main className="flex min-h-[85vh] items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-9">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-white">
              <GraduationCap size={30} />
            </div>

            <h1 className="mt-5 text-3xl font-black text-black">
              Welcome Back
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Login to your Smart Canteen account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Registration Number
              </label>

              <div className="relative">
                <UserRound
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleChange}
                  placeholder="Enter registration number"
                  required
                  className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-black"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-black"
                />
              </div>
            </div>

            {message && (
              <p className="rounded-lg bg-gray-100 p-3 text-center text-sm text-gray-700">
                {message}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-black py-3.5 font-bold text-white transition hover:bg-gray-800"
            >
              Login
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-bold text-black hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Login;
