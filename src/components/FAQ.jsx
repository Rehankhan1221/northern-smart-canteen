import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How can I place an order?",
    answer:
      "Simply explore our menu, select your favourite food items, add them to your cart, and complete the checkout process.",
  },
  {
    question: "How can I track my order?",
    answer:
      "After placing your order, visit the Track Order section to check whether your order is Pending, Preparing, Ready, or Completed.",
  },
  {
    question: "Do I need to register to place an order?",
    answer:
      "Yes, you need to create an account using your university registration number to place an order.",
  },
  {
    question: "Where can I collect my food?",
    answer:
      "Once your order status changes to Ready, you can collect your food from the university canteen.",
  },
  {
    question: "Can I order multiple food items?",
    answer:
      "Yes! You can add multiple food items to your cart and place them together in a single order.",
  },
  {
    question: "How can I contact canteen staff?",
    answer:
      "You can contact the canteen staff directly at the university canteen for help with your order.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10">
      <div className="mx-auto max-w-3xl">
        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-gray-500">
            Got Questions?
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-black md:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
            Everything you need to know about ordering from our smart canteen.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                  isOpen
                    ? "border-black bg-[#F7F7F7] shadow-sm"
                    : "border-gray-200 bg-white hover:border-gray-400"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                >
                  <span
                    className={`text-sm transition-colors duration-300 md:text-base ${
                      isOpen
                        ? "font-extrabold text-black"
                        : "font-bold text-gray-700"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen ? "bg-black text-white" : "bg-gray-100 text-black"
                    }`}
                  >
                    <ChevronDown
                      size={17}
                      className={`transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <p className="px-5 pb-5 text-sm leading-7 text-gray-500">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
