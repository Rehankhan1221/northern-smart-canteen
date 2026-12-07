import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

function FloatingOffer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed bottom-0 left-0 z-[100] w-full"
        >
          <div className="relative flex min-h-[115px] w-full items-center rounded-t-3xl border-t border-gray-700 bg-black px-3 py-2 shadow-[0_-8px_30px_rgba(0,0,0,0.18)] sm:min-h-[130px] sm:px-8">
            {/* Chef Image */}
            <div className="flex h-[95px] w-[105px] shrink-0 items-center justify-center sm:h-[110px] sm:w-[150px]">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJWaI8NOJlAkIyqvtb88E7ndj6YGEUFGN3f28EG6XvdQ&s=10"
                alt="Happy Chef"
                className="h-full w-full object-contain"
              />
            </div>

            {/* Offer Content */}
            <div className="min-w-0 flex-1 pl-3">
              <p className="text-[9px] font-bold uppercase tracking-[1.5px] text-yellow-400">
                Northern University
              </p>

              <h3 className="mt-1 text-sm font-extrabold text-white sm:text-xl">
                Hungry? Let's Order!
              </h3>

              <Link
                to="/menu"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-2 text-xs font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-lg sm:px-6 sm:py-2.5 sm:text-sm"
              >
                Explore Menu <ArrowRight size={16} />
              </Link>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setVisible(false)}
              aria-label="Close offer"
              className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 hover:rotate-90 hover:bg-white/20 sm:right-5"
            >
              <X size={15} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default FloatingOffer;
