import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  Clock,
  ChefHat,
  CheckCircle2,
  PackageCheck,
  ArrowLeft,
  ShoppingBag,
  XCircle,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import api from "../../services/api";

const steps = [
  {
    title: "Pending",
    description: "Waiting for canteen confirmation",
    icon: Clock,
  },
  {
    title: "Accepted",
    description: "Your order has been accepted",
    icon: CheckCircle2,
  },
  {
    title: "Preparing",
    description: "Your food is being prepared",
    icon: ChefHat,
  },
  {
    title: "Completed",
    description: "Order successfully collected",
    icon: PackageCheck,
  },
];

function Orders() {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/orders/my-orders");

      const orders = response.data.orders || [];

      if (orders.length > 0) {
        const latestOrder = [...orders].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        )[0];

        setOrder(latestOrder);
      } else {
        setOrder(null);
      }
    } catch (error) {
      console.error("Fetch orders error:", error);
      setError(error.response?.data?.message || "Unable to load your orders.");
      setOrder(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();

    window.addEventListener("focus", loadOrders);

    return () => {
      window.removeEventListener("focus", loadOrders);
    };
  }, [loadOrders]);

  const status = order?.status?.toLowerCase();

  const isCancelled = status === "cancelled";

  const statusLabels = {
    pending: "Pending",
    accepted: "Accepted",
    preparing: "Preparing",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  const displayStatus = statusLabels[status] || order?.status;

  const currentStep =
    {
      pending: 0,
      accepted: 1,
      preparing: 2,
      completed: 3,
    }[status] ?? -1;

  const total = order?.totalAmount || 0;

  const orderDate = order?.createdAt
    ? new Date(order.createdAt).toLocaleString()
    : "Date unavailable";

  if (loading) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4">
          <p className="text-sm font-semibold text-gray-500">
            Loading your orders...
          </p>
        </main>

        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4">
          <div className="text-center">
            <ShoppingBag size={55} className="mx-auto text-gray-400" />

            <h2 className="mt-5 text-2xl font-black text-black">
              Unable to Load Orders
            </h2>

            <p className="mt-2 text-sm text-gray-500">{error}</p>

            <button
              onClick={loadOrders}
              className="mt-6 rounded-full bg-black px-7 py-3 font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  if (!order) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4">
          <div className="text-center">
            <ShoppingBag size={55} className="mx-auto text-gray-400" />

            <h2 className="mt-5 text-2xl font-black text-black">
              No Orders Yet
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/menu"
              className="mt-6 inline-flex rounded-full bg-black px-7 py-3 font-semibold text-white"
            >
              Explore Menu
            </Link>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-10 md:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[2px] text-gray-500">
              Stay Updated
            </p>

            <h1 className="mt-2 text-3xl font-black text-black md:text-4xl">
              Track Your Order
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Follow your order progress and collect it from the canteen.
            </p>
          </div>

          {/* ORDER STATUS */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 md:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-gray-500">
                  ORDER NUMBER
                </p>

                <h2 className="mt-1 text-xl font-black text-black">
                  {order._id}
                </h2>

                <p className="mt-1 text-xs text-gray-400">{orderDate}</p>
              </div>

              <span
                className={`w-fit rounded-full px-4 py-2 text-xs font-bold ${
                  isCancelled
                    ? "bg-red-50 text-red-600"
                    : status === "preparing"
                      ? "bg-blue-50 text-blue-700"
                      : status === "completed"
                        ? "bg-gray-100 text-gray-700"
                        : status === "accepted"
                          ? "bg-green-50 text-green-700"
                          : "bg-yellow-50 text-yellow-700"
                }`}
              >
                {displayStatus}
              </span>
            </div>

            <div className="my-7 border-t border-gray-100" />

            {/* CANCELLED NOTIFICATION */}
            {isCancelled ? (
              <div className="rounded-xl border border-red-100 bg-red-50 p-5">
                <div className="flex items-center gap-3">
                  <XCircle size={25} className="text-red-600" />

                  <h3 className="text-lg font-extrabold text-red-700">
                    Order Cancelled
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-6 text-red-700">
                  Unfortunately, this order has been cancelled.
                </p>
              </div>
            ) : (
              <>
                {/* WAITING INFORMATION */}
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-3">
                    <Clock size={21} className="text-gray-700" />

                    <div>
                      <p className="text-sm font-bold text-black">
                        {status === "pending"
                          ? "Waiting for Approval"
                          : status === "accepted"
                            ? "Order Accepted"
                            : status === "preparing"
                              ? "Estimated Preparation Time"
                              : "Order Completed"}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {status === "pending"
                          ? "Your order has been placed. Please wait for canteen confirmation."
                          : status === "accepted"
                            ? order.estimatedPreparationTime
                              ? `Estimated time: ${order.estimatedPreparationTime} minutes`
                              : "The canteen has accepted your order."
                            : status === "preparing"
                              ? order.estimatedPreparationTime
                                ? `Estimated time: ${order.estimatedPreparationTime} minutes`
                                : "Your food is being prepared."
                              : "Thank you for ordering from Smart Canteen!"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* PROGRESS */}
                <div className="mt-8">
                  <h3 className="mb-6 text-base font-extrabold text-black">
                    Order Progress
                  </h3>

                  <div className="space-y-6">
                    {steps.map((step, index) => {
                      const Icon = step.icon;
                      const completed = index <= currentStep;
                      const active = index === currentStep;

                      return (
                        <div key={step.title} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div
                              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                                completed
                                  ? "bg-black text-white"
                                  : "border border-gray-200 bg-white text-gray-400"
                              }`}
                            >
                              <Icon size={19} />
                            </div>

                            {index !== steps.length - 1 && (
                              <div
                                className={`mt-2 h-8 w-0.5 ${
                                  index < currentStep
                                    ? "bg-black"
                                    : "bg-gray-200"
                                }`}
                              />
                            )}
                          </div>

                          <div className="pt-1">
                            <p
                              className={`text-sm font-bold ${
                                completed ? "text-black" : "text-gray-400"
                              }`}
                            >
                              {step.title}

                              {active && (
                                <span className="ml-2 text-xs font-semibold text-green-600">
                                  Current Status
                                </span>
                              )}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </section>

          {/* ORDER ITEMS */}
          <section className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 md:p-7">
            <h2 className="text-lg font-extrabold text-black">Order Items</h2>

            <div className="mt-5 space-y-4">
              {order.items.map((item, index) => (
                <div
                  key={item._id || item.product || index}
                  className="flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-bold text-black">
                      {item.productName}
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

            <div className="my-5 border-t border-gray-100" />

            <div className="flex justify-between font-extrabold text-black">
              <span>Total</span>
              <span>Rs. {total}</span>
            </div>
          </section>

          {/* PICKUP INFORMATION */}
          {!isCancelled && (
            <section className="mt-6 rounded-2xl bg-black p-5 text-white md:p-7">
              <div className="flex items-center gap-3">
                <ShoppingBag size={24} />

                <h2 className="text-lg font-extrabold">Pickup Information</h2>
              </div>

              <p className="mt-3 text-sm text-gray-300">
                Main University Canteen
              </p>

              <p className="mt-2 text-xs leading-5 text-gray-400">
                Please collect your order from the canteen counter when it is
                ready.
              </p>
            </section>
          )}

          <Link
            to="/menu"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-gray-600 transition hover:text-black"
          >
            <ArrowLeft size={17} />
            Back to Menu
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Orders;
