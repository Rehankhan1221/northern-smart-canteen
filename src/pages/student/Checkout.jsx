import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag, CreditCard, Wallet } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cartItems, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [formData, setFormData] = useState({
    fullName: "",
    registrationNumber: "",
    contactNumber: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newOrder = {
      id: `NUC-${Date.now()}`,
      date: new Date().toLocaleString(),
      status: "Pending",
      estimatedTime: "Waiting for canteen confirmation",
      customer: formData,
      paymentMethod,
      pickupLocation: "Main University Canteen",
      items: cartItems.map((item) => ({ ...item })),
      total: subtotal,
    };

    localStorage.setItem("canteenOrder", JSON.stringify(newOrder));

    clearCart();
    navigate("/orders");
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-10 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[2px] text-gray-500">
              Almost There
            </p>
            <h1 className="mt-2 text-3xl font-black text-black md:text-4xl">
              Checkout
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Complete your details and confirm your order.
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">
              <ShoppingBag size={45} className="mx-auto text-gray-300" />
              <h2 className="mt-5 text-xl font-bold text-black">
                Your cart is empty
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Add some delicious items before checkout.
              </p>
              <Link
                to="/menu"
                className="mt-6 inline-flex rounded-full bg-black px-6 py-3 text-sm font-bold text-white hover:bg-gray-800"
              >
                Explore Menu
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid gap-6 lg:grid-cols-[1fr_380px]"
            >
              {/* CUSTOMER DETAILS */}
              <div className="space-y-6">
                <section className="rounded-2xl border border-gray-200 bg-white p-5 md:p-7">
                  <h2 className="text-lg font-extrabold text-black">
                    Student Information
                  </h2>

                  <div className="mt-6 space-y-5">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Registration Number
                      </label>
                      <input
                        type="text"
                        name="registrationNumber"
                        value={formData.registrationNumber}
                        onChange={handleChange}
                        placeholder="e.g. 252-NUN-0093"
                        required
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Contact Number
                      </label>
                      <input
                        type="tel"
                        name="contactNumber"
                        value={formData.contactNumber}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        required
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-black"
                      />
                    </div>
                  </div>
                </section>

                {/* PICKUP LOCATION */}
                <section className="rounded-2xl border border-gray-200 bg-white p-5 md:p-7">
                  <h2 className="text-lg font-extrabold text-black">
                    Pickup Location
                  </h2>

                  <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
                    <p className="font-bold text-black">
                      Main University Canteen
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Collect your order from the canteen counter.
                    </p>
                  </div>
                </section>

                {/* PAYMENT METHOD */}

                <section className="rounded-2xl border border-gray-200 bg-white p-4 md:p-7">
                  <h2 className="text-lg font-extrabold text-black">
                    Payment Method
                  </h2>

                  <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                    Choose your preferred payment option.
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
                    {/* CASH */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("cash")}
                      className={`flex min-w-0 items-center gap-2 rounded-xl border p-2.5 text-left transition sm:gap-3 sm:p-4 ${
                        paymentMethod === "cash"
                          ? "border-black bg-gray-50"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <Wallet size={19} className="shrink-0 sm:size-6" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-black sm:text-sm">
                          Cash on Pickup
                        </p>
                        <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                          Pay at canteen counter
                        </p>
                      </div>
                    </button>

                    {/* EASYPAISA */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("easypaisa")}
                      className={`flex min-w-0 items-center gap-2 rounded-xl border p-2.5 text-left transition sm:gap-3 sm:p-4 ${
                        paymentMethod === "easypaisa"
                          ? "border-black bg-gray-50"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-green-50 text-[10px] font-black text-green-700 sm:h-9 sm:w-9 sm:text-xs">
                        EP
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-black sm:text-sm">
                          Easypaisa
                        </p>
                        <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                          Mobile wallet
                        </p>
                      </div>
                    </button>

                    {/* JAZZCASH */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("jazzcash")}
                      className={`flex min-w-0 items-center gap-2 rounded-xl border p-2.5 text-left transition sm:gap-3 sm:p-4 ${
                        paymentMethod === "jazzcash"
                          ? "border-black bg-gray-50"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[10px] font-black text-red-600 sm:h-9 sm:w-9 sm:text-xs">
                        JC
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-black sm:text-sm">
                          JazzCash
                        </p>
                        <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                          Mobile wallet
                        </p>
                      </div>
                    </button>

                    {/* CARD */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`flex min-w-0 items-center gap-2 rounded-xl border p-2.5 text-left transition sm:gap-3 sm:p-4 ${
                        paymentMethod === "card"
                          ? "border-black bg-gray-50"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <CreditCard size={19} className="shrink-0 sm:size-6" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-black sm:text-sm">
                          Credit / Debit Card
                        </p>
                        <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                          Card payment
                        </p>
                      </div>
                    </button>
                  </div>

                  <p className="mt-3 text-[10px] leading-4 text-gray-400 sm:text-xs">
                    Online payment options are currently for demonstration. Real
                    payment processing will be integrated with the backend.
                  </p>
                </section>
              </div>

              {/* ORDER SUMMARY */}
              <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
                <h2 className="text-lg font-extrabold text-black">
                  Order Summary
                </h2>

                <div className="mt-5 max-h-64 space-y-4 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 rounded-lg object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-black">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="text-sm font-bold text-black">
                        Rs. {item.price * item.quantity}
                      </p>
                    </div>
                  ))}
                </div>

                <Link
                  to="/menu"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-black"
                >
                  <ArrowLeft size={14} />
                  Add More Items
                </Link>

                <div className="my-5 border-t border-gray-200" />

                <div className="flex justify-between text-sm text-gray-500">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal}</span>
                </div>

                <div className="mt-4 flex justify-between text-sm text-gray-500">
                  <span>Pickup Fee</span>
                  <span>Free</span>
                </div>

                <div className="my-5 border-t border-gray-200" />

                <div className="flex justify-between text-base font-extrabold text-black">
                  <span>Total</span>
                  <span>Rs. {subtotal}</span>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full rounded-full bg-black px-5 py-3.5 text-sm font-bold text-white transition hover:bg-gray-800"
                >
                  Place Order
                </button>

                {message && (
                  <p className="mt-4 rounded-xl bg-gray-100 p-3 text-xs leading-5 text-gray-600">
                    {message}
                  </p>
                )}

                <p className="mt-4 text-center text-xs text-gray-400">
                  Thank you for choosing Smart Canteen!
                </p>
              </aside>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Checkout;
