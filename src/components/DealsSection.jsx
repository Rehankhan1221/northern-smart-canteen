import { Link } from "react-router-dom";
import { ArrowRight, Flame, Tag } from "lucide-react";

const deals = [
  {
    name: "Burger Feast Combo",
    description: "Burger, fries & drink",
    price: 499,
    oldPrice: 650,
    discount: "23% OFF",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyoYcdA9l2Hpbzp9WumJ8uCkXtB1K83fR0YG7OkSexkdZWXScBJ3ntrcSt&s=10",
  },
  {
    name: "Cheese Pizza",
    description: "Delicious cheesy pizza",
    price: 550,
    oldPrice: 650,
    discount: "15% OFF",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_4aGn1VO584EPbMq-rpavYLrYDRt71DqO9uQioHpGyQ&s=10",
  },
  {
    name: "Snacks",
    description: "Perfect for your break",
    price: 299,
    oldPrice: 350,
    discount: "15% OFF",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS4v1Yz0gjB8JHpHQ0gOPM3x5FOo0cMIwC5b4yYQRgX1qv4ixCWhS2QCJa&s=10",
  },
];

function DealsSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10">
      {/* Heading */}
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[2px] text-gray-500">
            <Flame size={14} />
            Special Offers
          </p>

          <h2 className="text-2xl font-extrabold tracking-tight text-black md:text-3xl">
            Today's Best Deals
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Grab your favourites at special prices.
          </p>
        </div>

        <Link
          to="/menu"
          className="hidden shrink-0 items-center gap-2 text-sm font-bold text-black transition-all duration-300 hover:gap-3 sm:flex"
        >
          View All <ArrowRight size={16} />
        </Link>
      </div>

      {/* Deal Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {deals.map((deal) => (
          <div
            key={deal.name}
            className="group flex items-center gap-4 overflow-hidden rounded-2xl border border-gray-100 bg-[#F7F7F7] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-[0_12px_25px_rgba(0,0,0,0.08)]"
          >
            {/* Image */}
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl sm:h-32 sm:w-32">
              <img
                src={deal.image}
                alt={deal.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />

              <span className="absolute left-2 top-2 rounded-md bg-red-600 px-2 py-1 text-[9px] font-extrabold tracking-wide text-white shadow-sm">
                {deal.discount}
              </span>
            </div>

            {/* Details */}
            <div className="min-w-0 flex-1 py-1">
              <span className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-gray-400">
                <Tag size={11} />
                Special Deal
              </span>

              <h3 className="truncate text-sm font-extrabold text-black">
                {deal.name}
              </h3>

              <p className="mt-1 truncate text-xs text-gray-500">
                {deal.description}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="text-base font-extrabold text-black">
                  Rs. {deal.price}
                </span>

                <span className="text-xs text-gray-400 line-through">
                  Rs. {deal.oldPrice}
                </span>
              </div>

              <Link
                to="/menu"
                className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-black px-4 py-2 text-[10px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 hover:shadow-md"
              >
                Order Now <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DealsSection;
