import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useCart } from "../../context/CartContext";
import { motion } from "framer-motion";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, subtotal } = useCart();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-10 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[2px] text-gray-500">
              Your Selection
            </p>
            <h1 className="mt-2 text-3xl font-black text-black md:text-4xl">
              Shopping Cart
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Review your items before placing your order.
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">
              <ShoppingBag size={45} className="mx-auto text-gray-300" />
              <h2 className="mt-5 text-xl font-bold text-black">
                Your cart is empty
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Looks like you haven't added anything yet.
              </p>
              <Link
                to="/menu"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-bold text-white transition hover:bg-gray-800"
              >
                Explore Menu <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-4">
                {cartItems.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    className="flex min-w-0 flex-col gap-2 rounded-2xl border border-gray-200 bg-white p-2.5 sm:flex-row sm:items-center sm:gap-4 sm:p-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-28 w-full rounded-xl object-cover sm:h-24 sm:w-28"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-gray-500">
                        {item.category}
                      </p>
                      <h3 className="mt-1 font-bold text-black">{item.name}</h3>
                      <p className="mt-2 text-sm font-bold text-black">
                        Rs. {item.price}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-1 sm:gap-4">
                      <div className="flex items-center gap-2 rounded-full border border-gray-200 px-2 py-1.5 sm:gap-3 sm:px-3 sm:py-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          className="text-gray-600 disabled:opacity-30"
                        >
                          <Minus size={15} />
                        </button>

                        <span className="min-w-4 text-center text-sm font-bold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="text-gray-600"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-full p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <p className="text-right text-sm font-extrabold text-black sm:w-24">
                      Rs. {item.price * item.quantity}
                    </p>
                  </motion.div>
                ))}

                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 pt-2 text-sm font-bold text-gray-600 transition hover:text-black"
                >
                  <ArrowRight size={16} className="rotate-180" />
                  Continue Shopping
                </Link>
              </div>

              <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6">
                <h2 className="text-lg font-extrabold text-black">
                  Order Summary
                </h2>

                <div className="mt-6 flex justify-between text-sm text-gray-500">
                  <span>Items</span>
                  <span>
                    {cartItems.reduce(
                      (total, item) => total + item.quantity,
                      0,
                    )}
                  </span>
                </div>

                <div className="mt-4 flex justify-between text-sm text-gray-500">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal}</span>
                </div>

                <div className="my-5 border-t border-gray-200" />

                <div className="flex justify-between text-base font-extrabold text-black">
                  <span>Total</span>
                  <span>Rs. {subtotal}</span>
                </div>

                <Link
                  to="/checkout"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-black px-5 py-3.5 text-sm font-bold text-white transition hover:bg-gray-800"
                >
                  Proceed to Checkout <ArrowRight size={17} />
                </Link>

                <p className="mt-4 text-center text-xs text-gray-400">
                  Fresh food, prepared for you!
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Cart;
