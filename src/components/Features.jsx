import { Zap, MapPin, Utensils, GraduationCap } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Fast Ordering",
    description: "Order your food in just a few clicks.",
  },
  {
    icon: MapPin,
    title: "Track Your Order",
    description: "Stay updated with your order status.",
  },
  {
    icon: Utensils,
    title: "Delicious Food",
    description: "Enjoy your favourite campus meals.",
  },
  {
    icon: GraduationCap,
    title: "Student Friendly",
    description: "A convenient experience for students.",
  },
];

function Features() {
  return (
    <section className="border-y border-gray-100 bg-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-7 px-5 py-8 md:grid-cols-4 md:gap-8 md:px-10">
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title} className="group flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F3F3F3] text-black transition-all duration-300 group-hover:bg-black group-hover:text-white">
              <Icon size={22} strokeWidth={1.8} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-black transition-colors duration-300">
                {title}
              </h3>

              <p className="mt-1 text-xs leading-5 text-gray-500">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
