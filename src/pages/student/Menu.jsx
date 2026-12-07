import { useState } from "react";
import { Search } from "lucide-react";
import SpecialOffers from "../../components/SpecialOffers";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useCart } from "../../context/CartContext";
import { Plus, Check } from "lucide-react";
const products = [
  // Burgers (5)
  {
    id: 1,
    name: "Classic Chicken Burger",
    category: "Burgers",
    price: 350,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    available: true,
  },
  {
    id: 2,
    name: "Zinger Burger",
    category: "Burgers",
    price: 420,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiFHR4UojjUcoLdMq-9aw1GWFMGr6RM1_CUxeWcqYFOQ&s=10",
    available: true,
  },
  {
    id: 3,
    name: "Cheese Burger",
    category: "Burgers",
    price: 450,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
    available: true,
  },
  {
    id: 4,
    name: "Beef Burger",
    category: "Burgers",
    price: 500,
    image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600",
    available: true,
  },
  {
    id: 5,
    name: "Double Patty Burger",
    category: "Burgers",
    price: 550,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600",
    available: true,
  },

  // Pizza (4)
  {
    id: 6,
    name: "Cheese Pizza",
    category: "Pizza",
    price: 650,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    available: true,
  },
  {
    id: 7,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 750,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600",
    available: true,
  },
  {
    id: 8,
    name: "Chicken Tikka Pizza",
    category: "Pizza",
    price: 700,
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600",
    available: true,
  },
  {
    id: 9,
    name: "Fajita Pizza",
    category: "Pizza",
    price: 750,
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
    available: true,
  },

  // Chips (4)
  {
    id: 10,
    name: "Lays Classic",
    category: "Chips",
    price: 100,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600",
    available: true,
  },
  {
    id: 11,
    name: "Lays Masala",
    category: "Chips",
    price: 100,
    image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=600",
    available: true,
  },
  {
    id: 12,
    name: "Pringles",
    category: "Chips",
    price: 250,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRstasTAI96628FhxNm1e72hApplcWHMuKNEyyEBo_fMEqTI68XeZRzKKEc&s=10",
    available: true,
  },
  {
    id: 13,
    name: "Kurkure",
    category: "Chips",
    price: 80,
    image: "https://images.unsplash.com/photo-1600952841320-db92ec4047ca?w=600",
    available: true,
  },

  // Biscuits (4)
  {
    id: 14,
    name: "Oreo Biscuits",
    category: "Biscuits",
    price: 100,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600",
    available: true,
  },
  {
    id: 15,
    name: "Chocolate Cookies",
    category: "Biscuits",
    price: 120,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600",
    available: true,
  },
  {
    id: 16,
    name: "Digestive Biscuits",
    category: "Biscuits",
    price: 90,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600",
    available: true,
  },
  {
    id: 17,
    name: "Butter Cookies",
    category: "Biscuits",
    price: 150,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600",
    available: true,
  },

  // Chocolates (4)
  {
    id: 18,
    name: "Dairy Milk",
    category: "Chocolates",
    price: 150,
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=600",
    available: true,
  },
  {
    id: 19,
    name: "KitKat",
    category: "Chocolates",
    price: 120,
    image:
      "https://www.nestle-confectionery.co.uk/sites/default/files/2025-01/kitkat.jpg",
    available: true,
  },
  {
    id: 20,
    name: "Snickers",
    category: "Chocolates",
    price: 180,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
    available: true,
  },
  {
    id: 21,
    name: "Galaxy Chocolate",
    category: "Chocolates",
    price: 200,
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=600",
    available: true,
  },

  // Cold Drinks (4)
  {
    id: 22,
    name: "Coca Cola",
    category: "Cold Drinks",
    price: 100,
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600",
    available: true,
  },
  {
    id: 23,
    name: "Pepsi",
    category: "Cold Drinks",
    price: 100,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600",
    available: true,
  },
  {
    id: 24,
    name: "Sprite",
    category: "Cold Drinks",
    price: 100,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOE-mSAvT7TMzABXBdtJLQbKT1mJS2NrVf5l_mpd1e6Tba8CfdVZ_0GaRi&s=10",
    available: true,
  },
  {
    id: 25,
    name: "Fanta",
    category: "Cold Drinks",
    price: 100,
    image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=600",
    available: true,
  },

  // Fresh Juices (4)
  {
    id: 26,
    name: "Fresh Orange Juice",
    category: "Fresh Juices",
    price: 180,
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600",
    available: true,
  },
  {
    id: 27,
    name: "Mango Juice",
    category: "Fresh Juices",
    price: 200,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
    available: true,
  },
  {
    id: 28,
    name: "Apple Juice",
    category: "Fresh Juices",
    price: 180,
    image: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=600",
    available: true,
  },
  {
    id: 29,
    name: "Watermelon Juice",
    category: "Fresh Juices",
    price: 170,
    image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=600",
    available: true,
  },

  // Snacks (4)
  {
    id: 30,
    name: "French Fries",
    category: "Snacks",
    price: 180,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
    available: true,
  },
  {
    id: 31,
    name: "Chicken Samosa",
    category: "Snacks",
    price: 100,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    available: true,
  },
  {
    id: 32,
    name: "Chicken Nuggets",
    category: "Snacks",
    price: 250,
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600",
    available: true,
  },
  {
    id: 33,
    name: "Chicken Sandwich",
    category: "Snacks",
    price: 220,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    available: true,
  },
];

function Menu() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Items");
  const [visibleCount, setVisibleCount] = useState(8);
  const [sortBy, setSortBy] = useState("Popular");
  const { addToCart } = useCart();
  const [addedProductId, setAddedProductId] = useState(null);

  const categories = [
    "All Items",
    "Burgers",
    "Pizza",
    "Chips",
    "Biscuits",
    "Chocolates",
    "Cold Drinks",
    "Fresh Juices",
    "Snacks",
  ];

  const filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        activeCategory === "All Items" || product.category === activeCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "Price Low to High") return a.price - b.price;
      if (sortBy === "Price High to Low") return b.price - a.price;
      return a.id - b.id;
    });

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-10">
          {/* Page Heading */}
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-gray-500">
              Northern University Smart Canteen
            </p>

            <h1 className="text-4xl font-black tracking-tight text-black md:text-5xl">
              Explore Our Menu
            </h1>

            <p className="mt-4 text-sm text-gray-500 md:text-base">
              Fresh favourites for every campus break.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mx-auto mb-10 flex max-w-2xl items-center gap-3 rounded-full border border-gray-200 bg-white px-5 py-4 shadow-sm transition focus-within:border-black">
            <Search size={20} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search your favourite food..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(8);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  document.getElementById("products-section")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }
              }}
              className="w-full bg-transparent text-sm text-black outline-none placeholder:text-gray-400"
            />
          </div>
          <SpecialOffers />

          {/* Categories */}
          <div className="mb-10">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-black">
                Food Categories
              </h2>

              <span className="text-xs font-medium text-gray-400">
                {products.length} Products
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setVisibleCount(8);
                  }}
                  className={`rounded-full border px-5 py-3 text-sm font-bold transition-all duration-300 ${
                    activeCategory === category
                      ? "border-black bg-black text-white"
                      : "border-gray-200 bg-white text-gray-600 hover:border-black hover:text-black"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Products Heading */}
          <div
            id="products-section"
            className="mb-7 flex flex-wrap items-center justify-between gap-4 scroll-mt-24"
          >
            <div>
              <h2 className="text-2xl font-black text-black">
                {activeCategory === "All Items"
                  ? "Popular Items"
                  : activeCategory}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Showing {filteredProducts.length} delicious items.
              </p>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 outline-none focus:border-black"
            >
              <option>Popular</option>
              <option>Price Low to High</option>
              <option>Price High to Low</option>
            </select>
          </div>

          {/* Product Grid */}
          {displayedProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {displayedProducts.map((product) => (
                <div
                  key={product.id}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gray-400 hover:shadow-xl"
                >
                  {/* Product Image */}
                  <div className="relative h-36 overflow-hidden bg-gray-100 sm:h-48">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-bold text-gray-700 shadow-sm">
                      {product.category}
                    </span>
                  </div>

                  {/* Product Information */}
                  <div className="p-3 sm:p-4">
                    <div className="mb-2 flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-green-500" />
                      <span className="text-[10px] font-semibold text-green-600">
                        Available
                      </span>
                    </div>

                    <h3 className="min-h-10 text-sm font-extrabold text-black sm:text-base">
                      {product.name}
                    </h3>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
                      <span className="text-sm font-black text-black sm:text-base">
                        Rs. {product.price}
                      </span>

                      <button
                        onClick={() => {
                          addToCart(product);
                          setAddedProductId(product.id);

                          setTimeout(() => {
                            setAddedProductId((current) =>
                              current === product.id ? null : current,
                            );
                          }, 2000);
                        }}
                        aria-label={`Add ${product.name} to cart`}
                        className={`flex h-9 w-9 items-center justify-center rounded-full text-white transition-all duration-300 hover:scale-110 ${
                          addedProductId === product.id
                            ? "bg-green-600"
                            : "bg-black hover:bg-gray-800"
                        }`}
                      >
                        {addedProductId === product.id ? (
                          <Check size={18} />
                        ) : (
                          <Plus size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 py-20 text-center">
              <Search size={35} className="mx-auto mb-3 text-gray-300" />
              <h3 className="font-bold text-gray-700">No products found</h3>
              <p className="mt-2 text-sm text-gray-400">
                Try another search or category.
              </p>
            </div>
          )}

          {/* Load More */}
          {visibleCount < filteredProducts.length && (
            <div className="mt-12 text-center">
              <p className="mb-4 text-xs text-gray-400">
                Showing {displayedProducts.length} of {filteredProducts.length}{" "}
                items
              </p>

              <button
                onClick={() => setVisibleCount((prev) => prev + 8)}
                className="rounded-full bg-black px-9 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-gray-800 hover:shadow-lg"
              >
                Load More Products
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Menu;
