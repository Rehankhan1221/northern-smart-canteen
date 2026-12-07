import { ArrowRight, Plus, Star } from "lucide-react";
import { Link } from "react-router-dom";

const products = [
  {
    name: "Classic Burger",
    category: "Burgers",
    price: 350,
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
    popular: true,
  },
  {
    name: "Cheese Pizza",
    category: "Pizza",
    price: 650,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700",
    popular: true,
  },
  {
    name: "French Fries",
    category: "Snacks",
    price: 180,
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700",
    popular: false,
  },
  {
    name: "Cold Coffee",
    category: "Drinks",
    price: 220,
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",
    popular: false,
  },
  {
    name: "Chicken Samosa",
    category: "Snacks",
    price: 100,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700",
    popular: false,
  },
];

function PopularItems() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10">
      {/* Heading */}
      <div className="mb-9 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[3px] text-gray-500">
            Student Favourites
          </p>

          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-black md:text-4xl">
            Popular Items
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            The delicious picks everyone loves on campus.
          </p>
        </div>

        <Link
          to="/menu"
          className="group flex shrink-0 items-center gap-2 text-sm font-bold text-black transition-all duration-300 hover:gap-3 hover:text-gray-500"
        >
          View All
          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:gap-6">
        {products.map((product) => (
          <div
            key={product.name}
            className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gray-200 hover:shadow-[0_15px_35px_rgba(0,0,0,0.09)]"
          >
            {/* Image */}
            <div className="relative h-36 overflow-hidden bg-gray-100 sm:h-52">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {product.popular && (
                <span className="absolute left-3 top-3 rounded-full bg-black px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-md">
                  Popular
                </span>
              )}
            </div>

            {/* Product Details */}
            <div className="p-3 sm:p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                {product.category}
              </p>

              <h3 className="mt-1 truncate text-sm font-bold text-black sm:text-base">
                {product.name}
              </h3>

              <div className="mt-2 flex items-center gap-1">
                <Star
                  size={13}
                  fill="currentColor"
                  className="text-yellow-500"
                />

                <span className="text-xs font-bold text-gray-700">
                  {product.rating}
                </span>

                <span className="text-[10px] text-gray-400">Demo rating</span>
              </div>

              {/* Price and Button */}
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
                <div>
                  <p className="text-[10px] font-medium text-gray-400">Price</p>

                  <p className="mt-0.5 text-sm font-extrabold text-black sm:text-base">
                    Rs. {product.price}
                  </p>
                </div>

                <button
                  aria-label={`Add ${product.name} to cart`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-white transition-all duration-300 hover:scale-110 hover:bg-gray-700 active:scale-95 sm:h-10 sm:w-10"
                >
                  <Plus size={19} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularItems;
