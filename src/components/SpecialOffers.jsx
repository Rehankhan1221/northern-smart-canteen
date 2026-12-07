import { Link } from "react-router-dom";
import { ArrowRight, Tag, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

function SpecialOffers() {
  return (
    <section className="py-6 md:py-8">
      <div className="mb-4">
        <p className="text-[9px] font-bold uppercase tracking-[2px] text-gray-500">
          Special Offers
        </p>
        <h2 className="mt-1 text-xl font-extrabold text-black md:text-2xl">
          Offers You’ll Love
        </h2>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {/* FIRST ORDER */}
        <motion.div
          whileHover={{ y: -2 }}
          className="relative overflow-hidden rounded-xl bg-black p-4 text-white md:p-5"
        >
          <div className="relative z-10">
            <div className="mb-2 flex items-center gap-2 text-[9px] font-semibold text-gray-300">
              <Sparkles size={12} />
              SPECIAL FOR NEW USERS
            </div>

            <h3 className="text-3xl font-black md:text-4xl">30% OFF</h3>

            <p className="mt-1 text-xs font-semibold">Your First Order!</p>

            <p className="mt-1 text-[10px] text-gray-400">
              Save more on your first campus order.
            </p>

            <Link
              to="/menu"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[10px] font-bold text-black hover:bg-gray-200"
            >
              Order Now <ArrowRight size={12} />
            </Link>
          </div>
        </motion.div>

        {/* TODAY'S DEALS */}
        <motion.div
          whileHover={{ y: -2 }}
          className="relative overflow-hidden rounded-xl border border-gray-200 bg-[#EEEEF0] p-4 md:p-5"
        >
          <div className="relative z-10">
            <div className="mb-2 flex items-center gap-2 text-[9px] font-bold text-gray-600">
              <Tag size={12} />
              LIMITED TIME DEALS
            </div>

            <h3 className="text-2xl font-black text-black md:text-3xl">
              Today’s Deals
            </h3>

            <p className="mt-1 text-xs font-semibold text-gray-800">
              Fresh Deals, Better Prices!
            </p>

            <p className="mt-1 text-[10px] text-gray-600">
              Explore today's discounted favourites.
            </p>

            <Link
              to="/today-deals"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-black px-4 py-1.5 text-[10px] font-bold text-white hover:bg-gray-800"
            >
              Explore Deals <ArrowRight size={12} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default SpecialOffers;
