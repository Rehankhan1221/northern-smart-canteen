import { Link } from "react-router-dom";
import { ArrowLeft, Tag, ShoppingBag } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const deals = [
  {
    id: 1,
    name: "Chicken Sandwich",
    category: "Snacks",
    oldPrice: 250,
    price: 200,
    discount: 20,
    image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=600",
  },
  {
    id: 2,
    name: "Chocolate Ice Cream",
    category: "Ice Cream",
    oldPrice: 180,
    price: 140,
    discount: 22,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
  },
  {
    id: 3,
    name: "Sting Energy Drink",
    category: "Cold Drinks",
    oldPrice: 120,
    price: 100,
    discount: 17,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600",
  },
  {
    id: 4,
    name: "Mineral Water",
    category: "Drinks",
    oldPrice: 80,
    price: 60,
    discount: 25,
    image: "https://images.unsplash.com/photo-1560023907-5f339617ea30?w=600",
  },
  {
    id: 5,
    name: "Chocolate Bar",
    category: "Chocolates",
    oldPrice: 150,
    price: 120,
    discount: 20,
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=600",
  },
  {
    id: 6,
    name: "Crispy Samosa",
    category: "Snacks",
    oldPrice: 100,
    price: 75,
    discount: 25,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
  },
  {
    id: 7,
    name: "Fresh Orange Juice",
    category: "Fresh Juices",
    oldPrice: 220,
    price: 180,
    discount: 18,
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600",
  },
  {
    id: 8,
    name: "Potato Chips",
    category: "Chips",
    oldPrice: 100,
    price: 80,
    discount: 20,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600",
  },
  {
    id: 9,
    name: "Chocolate Muffin",
    category: "Bakery",
    oldPrice: 180,
    price: 140,
    discount: 22,
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600",
  },
  {
    id: 10,
    name: "Vanilla Milkshake",
    category: "Cold Drinks",
    oldPrice: 250,
    price: 200,
    discount: 20,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600",
  },
];

function TodayDeals() {
  return (
    <div className="min-h-screen bg-[#F7F7FA] text-black">
      <Navbar />

      <main className="mx-auto max-w-[1400px] px-4 py-8 md:px-8 md:py-12">
        <Link
          to="/menu"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-black"
        >
          <ArrowLeft size={17} />
          Back to Menu
        </Link>

        <div className="mb-9">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-gray-500">
            <Tag size={15} />
            Limited Time Offers
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">
            Today’s Deals
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-500 md:text-base">
            Discover amazing discounts on snacks, drinks, sweets and your
            favourite campus treats.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {deals.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-36 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-48"
                />

                <span className="absolute left-2 top-2 rounded-full bg-black px-3 py-1 text-[10px] font-bold text-white sm:text-xs">
                  {item.discount}% OFF
                </span>
              </div>

              <div className="p-3 sm:p-4">
                <p className="text-[10px] font-semibold text-gray-400">
                  {item.category}
                </p>

                <h3 className="mt-1 truncate text-sm font-bold sm:text-base">
                  {item.name}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-base font-extrabold">
                    Rs. {item.price}
                  </span>

                  <span className="text-xs text-gray-400 line-through">
                    Rs. {item.oldPrice}
                  </span>
                </div>

                <Link
                  to="/menu"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-black py-2 text-[10px] font-bold text-white transition hover:bg-gray-800 sm:text-xs"
                >
                  <ShoppingBag size={14} />
                  View Menu
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default TodayDeals;
