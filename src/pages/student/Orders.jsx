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
import { useState, useEffect } from "react";

const steps = [
  {
    title: "Pending",
    description: "Waiting for canteen confirmation",
    icon: Clock,
  },
  {
    title: "Preparing",
    description: "Your food is being prepared",
    icon: ChefHat,
  },
  {
    title: "Ready",
    description: "Your order is ready for pickup",
    icon: PackageCheck,
  },
  {
    title: "Completed",
    description: "Order successfully collected",
    icon: CheckCircle2,
  },
];

function Orders() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const loadOrder = () => {
      const savedOrder = localStorage.getItem("canteenOrder");

      if (savedOrder) {
        setOrder(JSON.parse(savedOrder));
      } else {
        setOrder(null);
      }
    };

    loadOrder();

    // Update when Admin changes the order in another tab
    window.addEventListener("storage", loadOrder);

    // Refresh order when student returns to this page
    window.addEventListener("focus", loadOrder);

    return () => {
      window.removeEventListener("storage", loadOrder);
      window.removeEventListener("focus", loadOrder);
    };
  }, []);

  const currentStep = order
    ? steps.findIndex((step) => step.title === order.status)
    : -1;

  const total = order
    ? order.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    : 0;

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

  const isRejected = order.status === "Rejected";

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
                  {order.id}
                </h2>

                <p className="mt-1 text-xs text-gray-400">{order.date}</p>
              </div>

              <span
                className={`w-fit rounded-full px-4 py-2 text-xs font-bold ${
                  isRejected
                    ? "bg-red-50 text-red-600"
                    : order.status === "Preparing"
                      ? "bg-blue-50 text-blue-700"
                      : order.status === "Ready"
                        ? "bg-green-50 text-green-700"
                        : order.status === "Completed"
                          ? "bg-gray-100 text-gray-700"
                          : "bg-yellow-50 text-yellow-700"
                }`}
              >
                {order.status}
              </span>
            </div>

            <div className="my-7 border-t border-gray-100" />

            {/* REJECTED NOTIFICATION */}
            {isRejected ? (
              <div className="rounded-xl border border-red-100 bg-red-50 p-5">
                <div className="flex items-center gap-3">
                  <XCircle size={25} className="text-red-600" />

                  <h3 className="text-lg font-extrabold text-red-700">
                    Order Rejected
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-6 text-red-700">
                  Unfortunately, the canteen could not accept your order.
                </p>

                <div className="mt-4 rounded-lg bg-white p-3">
                  <p className="text-xs font-bold text-gray-500">
                    REJECTION REASON
                  </p>

                  <p className="mt-2 text-sm font-semibold text-gray-800">
                    {order.rejectionReason || "No reason provided."}
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* WAITING INFORMATION */}
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-3">
                    <Clock size={21} className="text-gray-700" />

                    <div>
                      <p className="text-sm font-bold text-black">
                        {order.status === "Pending"
                          ? "Waiting for Approval"
                          : order.status === "Preparing"
                            ? "Estimated Preparation Time"
                            : order.status === "Ready"
                              ? "Your Order is Ready!"
                              : "Order Completed"}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {order.status === "Pending"
                          ? "Your order has been placed. Please wait for canteen confirmation."
                          : order.status === "Preparing"
                            ? `Estimated time: ${order.estimatedTime || "Being prepared"}`
                            : order.status === "Ready"
                              ? "Please collect your order from the canteen counter."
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
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-bold text-black">{item.name}</p>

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
          {!isRejected && (
            <section className="mt-6 rounded-2xl bg-black p-5 text-white md:p-7">
              <div className="flex items-center gap-3">
                <ShoppingBag size={24} />

                <h2 className="text-lg font-extrabold">Pickup Information</h2>
              </div>

              <p className="mt-3 text-sm text-gray-300">
                Main University Canteen
              </p>

              <p className="mt-2 text-xs leading-5 text-gray-400">
                When your order is marked Ready, your unique pickup receipt will
                become available. Show it at the counter to collect your food.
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
