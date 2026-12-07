import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Burgers",
    subtitle: "Juicy & delicious",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
  },
  {
    name: "Pizza",
    subtitle: "Cheesy goodness",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
  },
  {
    name: "Chips",
    subtitle: "Crunchy snacks",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400",
  },
  {
    name: "Biscuits",
    subtitle: "Tea time treats",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400",
  },
  {
    name: "Chocolates",
    subtitle: "Sweet cravings",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400",
  },
  {
    name: "Cold Drinks",
    subtitle: "Cool & refreshing",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7uHYs1hlUS8FXknHbG15p3erMyoXD_IQ52DxI7UVdvhSE53pmUoQZ8V-7JQWHBq0BWNhV5Z6DlBRs6kVWMSJSWsL_55X7DF8qrEAjnHY&s=10",
  },
  {
    name: "Fresh Juices",
    subtitle: "Fresh & healthy",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
  },
  {
    name: "Snacks",
    subtitle: "Quick little bites",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0g-SYpMzwDu_HNY5-qVXug7J5cCarkcNIcsd2Lpzc9Icv4gcdgJRZrug&s=10",
  },
];

function FoodCategories() {
  return (
    <section className="mx-auto max-w-[1440px] bg-[#F7F7FA] px-5 py-16 md:px-10">
      {/* Section Heading */}
      <div className="mb-9 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-gray-500">
            Explore Our Menu
          </p>

          <h2 className="text-2xl font-extrabold tracking-tight text-black md:text-3xl">
            What Are You Craving?
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Find something delicious for your next campus break.
          </p>
        </div>

        <Link
          to="/menu"
          className="hidden shrink-0 items-center gap-2 text-sm font-bold text-black transition-all duration-300 hover:gap-3 sm:flex"
        >
          View All <ArrowRight size={17} />
        </Link>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        {categories.map((category) => (
          <Link
            to="/menu"
            key={category.name}
            className="group overflow-hidden rounded-xl border border-gray-100 bg-white p-2 transition-all duration-300 hover:-translate-y-1.5 hover:border-gray-300 hover:shadow-[0_12px_25px_rgba(0,0,0,0.08)]"
          >
            {/* Food Image */}
            <div className="h-24 overflow-hidden rounded-lg bg-gray-100">
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
            </div>

            {/* Category Details */}
            <div className="px-1 pb-2 pt-3">
              <h3 className="truncate text-sm font-bold text-black">
                {category.name}
              </h3>

              <p className="mt-1 truncate text-[11px] text-gray-500">
                {category.subtitle}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default FoodCategories;
