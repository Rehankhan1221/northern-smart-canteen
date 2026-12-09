import { useCallback, useEffect, useState } from "react";
import { Search, Plus, Check } from "lucide-react";
import SpecialOffers from "../../components/SpecialOffers";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useCart } from "../../context/CartContext";
import api from "../../services/api";

// Backend category names and their display labels
const categoryLabels = {
  burger: "Burgers",
  pizza: "Pizza",
  snaks: "Snacks",
  drinks: "Cold Drinks",
  chips: "Chips",
  biscuits: "Biscuits",
  cholcolates: "Chocolates",
  freshjuices: "Fresh Juices",
};

const categories = [
  { value: "all", label: "All Items" },
  { value: "burger", label: "Burgers" },
  { value: "pizza", label: "Pizza" },
  { value: "chips", label: "Chips" },
  { value: "biscuits", label: "Biscuits" },
  { value: "cholcolates", label: "Chocolates" },
  { value: "drinks", label: "Cold Drinks" },
  { value: "freshjuices", label: "Fresh Juices" },
  { value: "snaks", label: "Snacks" },
];

function Menu() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(8);
  const [sortBy, setSortBy] = useState("Popular");
  const [addedProductId, setAddedProductId] = useState(null);

  const { addToCart } = useCart();

  // Fetch products from backend
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/products");

      const backendProducts = response.data.products;

      if (!Array.isArray(backendProducts)) {
        throw new Error("Invalid products response from server.");
      }

      // Convert backend product structure into frontend structure
      const formattedProducts = backendProducts.map((product) => ({
        ...product,
        id: product._id,
        category: categoryLabels[product.category] || product.category,
        categoryValue: product.category,
        available: product.status === "available",
      }));

      setProducts(formattedProducts);
    } catch (err) {
      console.error("Products API error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load products. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Search and category filtering
  const filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.categoryValue === activeCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "Price Low to High") {
        return a.price - b.price;
      }

      if (sortBy === "Price High to Low") {
        return b.price - a.price;
      }

      // Popular keeps the backend's default order
      return 0;
    });

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const activeCategoryLabel =
    categories.find((category) => category.value === activeCategory)?.label ||
    "All Items";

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
                  key={category.value}
                  onClick={() => {
                    setActiveCategory(category.value);
                    setVisibleCount(8);
                  }}
                  className={`rounded-full border px-5 py-3 text-sm font-bold transition-all duration-300 ${
                    activeCategory === category.value
                      ? "border-black bg-black text-white"
                      : "border-gray-200 bg-white text-gray-600 hover:border-black hover:text-black"
                  }`}
                >
                  {category.label}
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
                {activeCategory === "all"
                  ? "Popular Items"
                  : activeCategoryLabel}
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

          {/* Loading State */}
          {loading ? (
            <div className="py-20 text-center">
              <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-black" />
              <p className="text-sm font-medium text-gray-500">
                Loading products...
              </p>
            </div>
          ) : error ? (
            /* API Error State */
            <div className="rounded-2xl border border-red-200 bg-red-50 py-16 text-center">
              <h3 className="font-bold text-red-700">
                Unable to load products
              </h3>

              <p className="mt-2 text-sm text-red-500">{error}</p>

              <button
                onClick={fetchProducts}
                className="mt-5 rounded-full bg-black px-7 py-3 text-sm font-bold text-white transition hover:bg-gray-800"
              >
                Try Again
              </button>
            </div>
          ) : displayedProducts.length > 0 ? (
            /* Product Grid */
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
                      <span
                        className={`h-2 w-2 rounded-full ${
                          product.available ? "bg-green-500" : "bg-red-500"
                        }`}
                      />

                      <span
                        className={`text-[10px] font-semibold ${
                          product.available ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {product.available ? "Available" : "Out of Stock"}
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
                        disabled={!product.available}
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
                        className={`flex h-9 w-9 items-center justify-center rounded-full text-white transition-all duration-300 ${
                          !product.available
                            ? "cursor-not-allowed bg-gray-300"
                            : addedProductId === product.id
                              ? "bg-green-600"
                              : "bg-black hover:scale-110 hover:bg-gray-800"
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
            /* Empty State */
            <div className="rounded-2xl border border-dashed border-gray-300 py-20 text-center">
              <Search size={35} className="mx-auto mb-3 text-gray-300" />

              <h3 className="font-bold text-gray-700">No products found</h3>

              <p className="mt-2 text-sm text-gray-400">
                Try another search or category.
              </p>
            </div>
          )}

          {/* Load More */}
          {!loading && !error && visibleCount < filteredProducts.length && (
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
