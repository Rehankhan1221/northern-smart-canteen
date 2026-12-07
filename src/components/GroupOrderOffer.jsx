import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Users, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function GroupOrderOffer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ x: 350, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 350, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-20 right-3 z-[90] w-[270px] max-w-[calc(100%-24px)] sm:bottom-6 sm:right-5 sm:w-[300px]"
        >
          <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 shadow-2xl sm:p-4">
            <button
              onClick={() => setVisible(false)}
              className="absolute right-3 top-3 rounded-full bg-gray-100 p-1.5 text-gray-500 transition hover:bg-gray-200 hover:text-black"
              aria-label="Close offer"
            >
              <X size={15} />
            </button>

            <div className="mb-3 flex items-center gap-2">
              <div className="rounded-full bg-black p-1.5 text-white">
                <Sparkles size={14} />
              </div>

              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-500">
                Special Campus Offer
              </span>
            </div>

            <div className="mb-3">
              <h2 className="text-3xl font-black tracking-tight text-black">
                12% OFF
              </h2>

              <h3 className="mt-1 text-base font-extrabold text-black">
                Group Order, Save More!
              </h3>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                Order together with your friends and enjoy an exclusive discount
                on your group order.
              </p>
            </div>

            <div className="mb-3 flex items-center gap-2 rounded-xl bg-gray-50 p-2">
              <Users size={20} className="shrink-0 text-gray-700" />

              <div>
                <p className="text-xs font-bold text-black">Better Together</p>

                <p className="text-[10px] text-gray-500">
                  Share your order with friends.
                </p>
              </div>
            </div>

            <Link
              to="/menu"
              onClick={() => setVisible(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-black py-2.5 text-xs font-bold text-white transition hover:bg-gray-800"
            >
              Explore Menu
              <ArrowRight size={15} />
            </Link>

            <p className="mt-2 text-center text-[9px] text-gray-400">
              Terms and conditions may apply.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default GroupOrderOffer;
