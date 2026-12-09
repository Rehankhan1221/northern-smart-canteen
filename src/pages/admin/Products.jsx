import { useState, useEffect, useCallback } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Package,
  CheckCircle,
  AlertCircle,
  X,
} from "lucide-react";
import api from "../../services/api";

const categoryLabels = {
  burger: "Burgers",
  pizza: "Pizza",
  snaks: "Snacks",
  drinks: "Drinks",
  chips: "Chips",
  biscuits: "Biscuits",
  cholcolates: "Chocolates",
  freshjuices: "Fresh Juices",
};

const categoryValues = {
  Burgers: "burger",
  Pizza: "pizza",
  Snacks: "snaks",
  Drinks: "drinks",
  Chips: "chips",
  Biscuits: "biscuits",
  Chocolates: "cholcolates",
  "Fresh Juices": "freshjuices",
};

const categoryOptions = Object.keys(categoryValues);

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "Burgers",
    price: "",
    image: "",
  });

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/products");
      setProducts(response.data.products || []);
    } catch (err) {
      console.error("Load products error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load products. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const categories = [
    "All",
    ...new Set(
      products.map(
        (product) => categoryLabels[product.category] || product.category,
      ),
    ),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const productCategory =
      categoryLabels[product.category] || product.category;

    const matchesCategory = category === "All" || productCategory === category;

    return matchesSearch && matchesCategory;
  });

  const openAddForm = () => {
    setEditingId(null);
    setFormData({
      name: "",
      category: "Burgers",
      price: "",
      image: "",
    });
    setError("");
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setEditingId(product._id);

    setFormData({
      name: product.name,
      category: categoryLabels[product.category] || "Burgers",
      price: product.price,
      image: product.image,
    });

    setError("");
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.price ||
      Number(formData.price) <= 0 ||
      !formData.image.trim()
    ) {
      setError("Please fill in all fields correctly.");
      return;
    }

    const payload = {
      name: formData.name.trim(),
      category: categoryValues[formData.category],
      price: Number(formData.price),
      image: formData.image.trim(),
    };

    try {
      setSaving(true);
      setError("");

      if (editingId) {
        await api.patch(`/products/${editingId}`, payload);
      } else {
        await api.post("/products", payload);
      }

      setShowForm(false);
      setEditingId(null);

      await loadProducts();
    } catch (err) {
      console.error("Save product error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to save product. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const toggleStock = async (product) => {
    const newStatus =
      product.status === "available" ? "out of stock" : "available";

    try {
      setError("");

      await api.patch(`/products/${product._id}`, {
        status: newStatus,
      });

      await loadProducts();
    } catch (err) {
      console.error("Update stock error:", err);
      setError(
        err.response?.data?.message || "Unable to update product availability.",
      );
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      setError("");

      await api.delete(`/products/${id}`);

      await loadProducts();
    } catch (err) {
      console.error("Delete product error:", err);
      setError(err.response?.data?.message || "Unable to delete product.");
    }
  };

  const stats = [
    {
      label: "Total Products",
      value: products.length,
      icon: Package,
    },
    {
      label: "Available",
      value: products.filter((p) => p.status === "available").length,
      icon: CheckCircle,
    },
    {
      label: "Out of Stock",
      value: products.filter((p) => p.status === "out of stock").length,
      icon: AlertCircle,
    },
  ];

  return (
    <main className="min-h-screen w-full min-w-0 max-w-full overflow-x-hidden bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-4 sm:px-8">
        <div className="min-w-0">
          <h1 className="text-lg font-black text-black sm:text-2xl">
            Products Management
          </h1>

          <p className="mt-1 text-xs text-gray-500">
            Manage your canteen menu items
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex shrink-0 items-center gap-2 rounded-full bg-black px-3 py-3 text-xs font-bold text-white transition hover:bg-gray-800 sm:px-5 sm:text-sm"
        >
          <Plus size={17} />
          <span className="hidden sm:inline">Add Product</span>
          <span className="sm:hidden">Add</span>
        </button>
      </header>

      <div className="w-full min-w-0 p-4 sm:p-6 lg:p-8">
        {/* Statistics */}
        <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="min-w-0 rounded-2xl border border-gray-200 bg-white p-3 sm:p-5"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-gray-500 sm:text-sm">
                    {item.label}
                  </span>

                  <Icon size={19} className="shrink-0 text-gray-500" />
                </div>

                <p className="mt-3 text-2xl font-black text-black">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Products Section */}
        <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white">
          {/* Search and Categories */}
          <div className="space-y-4 border-b border-gray-100 p-4 sm:p-5">
            <div>
              <h3 className="font-black text-black">All Products</h3>

              <p className="mt-1 text-xs text-gray-500">
                Search and manage your menu items
              </p>
            </div>

            <div className="relative w-full max-w-md">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full min-w-0 rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-black"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                    category === item
                      ? "bg-black text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && !showForm && (
            <div className="m-4 flex items-center justify-between gap-3 rounded-xl bg-red-50 p-3 text-sm text-red-600">
              <span>{error}</span>
              <button onClick={loadProducts} className="font-bold underline">
                Retry
              </button>
            </div>
          )}

          {/* Responsive Table */}
          <div className="w-full max-w-full overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Availability</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-12 text-center text-sm text-gray-500"
                    >
                      Loading products...
                    </td>
                  </tr>
                ) : (
                  <>
                    {filteredProducts.map((product) => (
                      <tr
                        key={product._id}
                        className="text-sm transition hover:bg-gray-50"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-cover"
                              />
                            </div>

                            <span className="font-bold text-black">
                              {product.name}
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {categoryLabels[product.category] || product.category}
                        </td>

                        <td className="px-5 py-4 font-bold text-black">
                          Rs. {product.price}
                        </td>

                        <td className="px-5 py-4">
                          <button
                            onClick={() => toggleStock(product)}
                            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ${
                              product.status === "available"
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-600"
                            }`}
                          >
                            {product.status === "available"
                              ? "Available"
                              : "Out of Stock"}
                          </button>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => openEditForm(product)}
                              aria-label="Edit product"
                              className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              onClick={() => deleteProduct(product._id)}
                              aria-label="Delete product"
                              className="rounded-lg border border-gray-200 p-2 text-red-500 transition hover:bg-red-50"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredProducts.length === 0 && (
                      <tr>
                        <td
                          colSpan="5"
                          className="px-5 py-12 text-center text-sm text-gray-500"
                        >
                          No products found.
                        </td>
                      </tr>
                    )}
                  </>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
            Showing {filteredProducts.length} of {products.length} products
          </div>
        </section>
      </div>

      {/* Add / Edit Product Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="my-auto flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
          >
            {/* Modal Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-100 p-5 sm:p-6">
              <div>
                <h2 className="text-xl font-black text-black">
                  {editingId ? "Edit Product" : "Add New Product"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Enter product information below
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="shrink-0 rounded-full p-2 transition hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            {/* Form Content */}
            <div className="min-h-0 space-y-4 overflow-y-auto p-5 sm:p-6">
              {error && (
                <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Product Name
                </label>

                <input
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g. Chicken Burger"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Category
                </label>

                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                >
                  {categoryOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Price (Rs.)
                </label>

                <input
                  required
                  type="number"
                  min="1"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  placeholder="Enter price"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Food Image URL
                </label>

                <input
                  required
                  type="url"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                  placeholder="https://example.com/burger.jpg"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Paste a direct URL of the food image.
                </p>

                {formData.image && (
                  <div className="mt-3 h-28 w-28 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                    <img
                      src={formData.image}
                      alt="Food preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex shrink-0 gap-3 border-t border-gray-100 p-5 sm:p-6">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                disabled={saving}
                className="flex-1 rounded-full border border-gray-200 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="flex-1 rounded-full bg-black py-3 text-sm font-bold text-white transition hover:bg-gray-800 disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Save Changes"
                    : "Add Product"}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}

export default Products;
