import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, ShoppingBag, CheckCircle2, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Explore Your Food",
    description: "Browse the menu and choose your favourite meals.",
  },
  {
    number: "02",
    icon: ShoppingBag,
    title: "Place Your Order",
    description: "Add your food to cart and order online easily.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Pick Up & Enjoy",
    description: "Track your order and collect it when ready.",
  },
];

function HowItWorks() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-10">
      <div className="grid items-center gap-8 overflow-hidden rounded-2xl border border-gray-100 bg-[#F4F4F6] px-6 py-8 md:grid-cols-2 md:px-12 md:py-10">
        {/* LEFT CONTENT */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[2px] text-gray-500">
            Simple & Convenient
          </p>

          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-black md:text-4xl">
            Delicious Food,
            <br />
            Just 3 Easy Steps!
          </h2>

          <p className="mt-3 max-w-md text-sm leading-6 text-gray-600">
            Ordering your favourite campus food has never been easier. Follow
            these simple steps and enjoy!
          </p>

          {/* STEPS */}
          <div className="mt-8 space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.12 }}
                  className="group flex items-center gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-black text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold tracking-wider text-gray-400">
                        {step.number}
                      </span>

                      <h3 className="text-sm font-extrabold text-black">
                        {step.title}
                      </h3>
                    </div>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* BUTTON */}
          <Link
            to="/menu"
            className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-gray-800 hover:shadow-lg"
          >
            Explore Menu
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* RIGHT CHEF IMAGE */}
        <div className="relative flex min-h-[300px] items-center justify-center md:min-h-[420px]">
          <motion.img
            src="https://media.istockphoto.com/id/503481012/vector/fat-cartoon-chef.jpg?s=612x612&w=0&k=20&c=o0z8Ulj2cnK7cKAyWhz7vYyI87WeN18c43521E8ZGCg="
            alt="Cartoon chef mascot"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 h-[290px] w-full object-contain mix-blend-multiply md:h-[400px]"
          />

          <span className="absolute bottom-4 right-4 z-20 rounded-full bg-black px-4 py-2 text-xs font-bold text-white shadow-lg">
            Fresh Food, Happy Mood!
          </span>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
