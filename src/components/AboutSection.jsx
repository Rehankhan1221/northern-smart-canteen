import { Link } from "react-router-dom";
import { ChefHat, Clock, Smartphone, Heart, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

function AboutSection() {
  const features = [
    {
      icon: Clock,
      title: "Save Your Time",
      description:
        "Order your favorite food online and avoid unnecessary waiting in queues.",
    },
    {
      icon: Smartphone,
      title: "Easy Ordering",
      description:
        "Browse the menu, select your food and place your order with ease.",
    },
    {
      icon: Heart,
      title: "Student Focused",
      description:
        "A convenient food ordering experience designed for university students.",
    },
  ];

  return (
    <section id="about" className="scroll-mt-24 bg-white px-4 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="rounded-full bg-gray-100 px-5 py-2 text-xs font-bold uppercase tracking-widest text-gray-600">
            About Us
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-black md:text-5xl">
            Making Campus Food
            <span className="block text-gray-400">Ordering Easier</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-500 md:text-base">
            Northern University Smart Canteen brings a convenient food ordering
            experience to campus. Explore your favorite meals, order online and
            track your order without unnecessary waiting.
          </p>
        </motion.div>

        {/* ABOUT CONTENT */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-gray-100 p-8 md:p-12"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white">
              <ChefHat size={34} />
            </div>

            <h3 className="mt-7 text-2xl font-black text-black md:text-3xl">
              Good Food,
              <br />
              Good Mood!
            </h3>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              Our goal is to make campus dining simple and organized. Students
              can explore available food items, place orders and follow their
              order progress through one platform.
            </p>

            <Link
              to="/menu"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-black px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-gray-800"
            >
              Explore Menu
              <ArrowRight size={18} />
            </Link>
          </motion.div>

          {/* FEATURES */}
          <div className="space-y-7">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex gap-5 rounded-2xl border border-gray-100 p-5 transition hover:border-gray-300 hover:shadow-sm md:p-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-black text-white">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-black">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-16 border-t border-gray-200 pt-8 text-center">
          <p className="text-sm font-semibold text-gray-500">
            Northern University Smart Canteen
            <span className="mx-2 text-gray-300">•</span>
            Order • Track • Enjoy
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
