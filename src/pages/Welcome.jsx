import { Link } from "react-router-dom";
import { GraduationCap, ShieldCheck, ArrowRight, ChefHat } from "lucide-react";
import { motion } from "framer-motion";

function Welcome() {
  return (
    <main className="flex min-h-screen flex-col bg-white px-5 py-8">
      <header className="mx-auto flex w-full max-w-6xl items-center gap-3">
        <div className="rounded-xl bg-black p-3 text-white">
          <ChefHat size={26} />
        </div>

        <div>
          <h1 className="text-lg font-black text-black">Northern University</h1>
          <p className="text-xs font-medium text-gray-500">Smart Canteen</p>
        </div>
      </header>

      <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="rounded-full bg-gray-100 px-5 py-2 text-xs font-bold uppercase tracking-widest text-gray-600">
            Welcome to Smart Canteen
          </span>

          <h2 className="mt-7 text-3xl font-black tracking-tight text-black sm:text-4xl md:text-5xl">
            Choose Your Portal
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
            Select your portal to access the Northern University Smart Canteen
            platform.
          </p>
        </motion.div>

        <div className="grid w-full gap-5 md:grid-cols-2">
          <motion.div
            whileHover={{ y: -5 }}
            className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl md:p-9"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white">
              <GraduationCap size={34} />
            </div>

            <h3 className="mt-7 text-2xl font-black text-black">
              Student Portal
            </h3>

            <p className="mt-3 min-h-14 text-sm leading-6 text-gray-500">
              Explore the menu, order your favorite food and track your orders
              easily.
            </p>

            <Link
              to="/login"
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-black px-6 py-4 text-sm font-bold text-white transition hover:bg-gray-800"
            >
              Continue as Student
              <ArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl md:p-9"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-black">
              <ShieldCheck size={34} />
            </div>

            <h3 className="mt-7 text-2xl font-black text-black">
              Admin / Staff Portal
            </h3>

            <p className="mt-3 min-h-14 text-sm leading-6 text-gray-500">
              Manage food items, handle incoming orders and manage canteen
              operations.
            </p>

            <Link
              to="/staff-login"
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-full border border-black bg-white px-6 py-4 text-sm font-bold text-black transition hover:bg-black hover:text-white"
            >
              Continue as Staff
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-gray-100 pt-6 text-center">
        <p className="text-xs font-medium text-gray-400">
          Northern University Smart Canteen
          <span className="mx-2">•</span>
          Order • Track • Enjoy
        </p>
      </footer>
    </main>
  );
}

export default Welcome;
