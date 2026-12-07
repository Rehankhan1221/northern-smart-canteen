import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Ali Ahmed",
    role: "BS Computer Science",
    review:
      "Ordering food from the university canteen has become so easy. I can order before my break and collect it without waiting.",
    rating: 5,
    initials: "AA",
  },
  {
    name: "Sara Khan",
    role: "BS Software Engineering",
    review:
      "I really like the order tracking feature. It saves time and helps me know exactly when my food is ready.",
    rating: 5,
    initials: "SK",
  },
  {
    name: "Hamza Malik",
    role: "BS Information Technology",
    review:
      "The website is simple to use, and the food categories make finding my favourite meals much easier.",
    rating: 5,
    initials: "HM",
  },
];

function Testimonials() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10">
      {/* Heading */}
      <div className="mb-10 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-gray-500">
          Student Feedback
        </p>

        <h2 className="text-3xl font-extrabold tracking-tight text-black md:text-4xl">
          What Students Say
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
          A better canteen experience, loved by our university students.
        </p>
      </div>

      {/* Review Cards */}
      <div className="grid gap-5 md:grid-cols-3">
        {reviews.map((review, index) => (
          <motion.div
            key={review.initials}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.12 }}
            className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gray-400 hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)]"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star
                    key={index}
                    size={15}
                    fill="currentColor"
                    className="text-yellow-500"
                  />
                ))}
              </div>

              <Quote
                size={28}
                className="text-gray-200 transition-all duration-300 group-hover:scale-110 group-hover:text-black"
              />
            </div>

            <p className="min-h-[110px] text-sm leading-7 text-gray-600">
              "{review.review}"
            </p>

            <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-sm font-bold text-white transition-transform duration-300 group-hover:scale-105">
                {review.initials}
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-bold text-black">{review.name}</h3>

                <p className="mt-1 text-xs text-gray-500">{review.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
