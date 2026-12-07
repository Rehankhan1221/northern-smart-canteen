import { useState } from "react";
import { ArrowRight, Mail, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl bg-black px-6 py-12 text-center text-white md:px-12 md:py-16"
      >
        <div className="relative z-10 mx-auto max-w-2xl">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-transform duration-300 hover:scale-110">
            <Mail size={22} />
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-gray-400">
            Stay Connected
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Stay Updated With Us
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-gray-400">
            Get the latest canteen updates, special deals and exciting food
            offers delivered to your inbox.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-lg flex-col gap-3 rounded-xl bg-white p-2 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              placeholder="Enter your email address"
              className="min-w-0 flex-1 rounded-lg px-4 py-3 text-sm text-black outline-none placeholder:text-gray-400"
            />

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-gray-800"
            >
              Subscribe
              <ArrowRight size={17} />
            </button>
          </form>

          {subscribed ? (
            <p className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-green-400">
              <CheckCircle size={15} />
              Thank you for subscribing!
            </p>
          ) : (
            <p className="mt-4 text-xs text-gray-500">
              No spam. Just delicious updates!
            </p>
          )}
        </div>
      </motion.div>
    </section>
  );
}

export default Newsletter;
