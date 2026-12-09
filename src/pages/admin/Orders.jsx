import { useCallback, useEffect, useState } from "react";
import {
  ShoppingBag,
  Search,
  Clock,
  CheckCircle,
  ChefHat,
  Eye,
  X,
} from "lucide-react";
import api from "../../services/api";

function Orders() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [prepTime, setPrepTime] = useState("15");
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");

  // Fetch all orders from backend
  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/orders", {
        authRole: "staff",
      });

      setOrders(response.data.orders || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load orders. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Format order ID
  const formatOrderId = (id) =>
    id ? `NUC-${id.slice(-6).toUpperCase()}` : "N/A";

  // Format order date and time
  const formatOrderTime = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-PK", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  // Get student information
  const getStudentName = (order) =>
    order.student?.fullName || "Unknown Student";

  const getRegistrationNumber = (order) =>
    order.student?.registration_no || "N/A";

  // Format order items
  const getOrderItems = (order) =>
    (order.items || [])
      .map((item) => `${item.productName || "Item"} × ${item.quantity}`)
      .join(", ") || "No items";

  // Calculate total quantity
  const getItemCount = (order) =>
    (order.items || []).reduce(
      (total, item) => total + Number(item.quantity || 0),
      0,
    );

  // Update order status
  const updateOrderStatus = async (orderId, status, extraData = {}) => {
    setActionLoading(true);
    setActionError("");

    try {
      await api.patch(
        `/orders/${orderId}/status`,
        {
          status,
          ...extraData,
        },
        {
          authRole: "staff",
        },
      );

      setSelectedOrder(null);
      await fetchOrders();
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Unable to update order status.",
      );
    } finally {
      setActionLoading(false);
    }
  };

  // Cancel order
  const cancelOrder = async (orderId) => {
    setActionLoading(true);
    setActionError("");

    try {
      await api.patch(
        `/orders/${orderId}/cancel`,
        {},
        {
          authRole: "staff",
        },
      );

      setSelectedOrder(null);
      await fetchOrders();
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Unable to cancel this order.",
      );
    } finally {
      setActionLoading(false);
    }
  };

  const filters = [
    "All",
    "Pending",
    "Accepted",
    "Preparing",
    "Completed",
    "Cancelled",
  ];

  // Search and filter orders
  const filteredOrders = orders.filter((order) => {
    const status = order.status || "";

    const matchesFilter =
      activeFilter === "All" || status === activeFilter.toLowerCase();

    const searchText = search.toLowerCase();

    const matchesSearch =
      formatOrderId(order._id).toLowerCase().includes(searchText) ||
      getStudentName(order).toLowerCase().includes(searchText) ||
      getRegistrationNumber(order).toLowerCase().includes(searchText);

    return matchesFilter && matchesSearch;
  });

  // Status colors
  const statusStyle = {
    pending: "bg-yellow-100 text-yellow-700",
    accepted: "bg-purple-100 text-purple-700",
    preparing: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  const formatStatus = (status) =>
    status ? status.charAt(0).toUpperCase() + status.slice(1) : "Unknown";

  const closeOrderDetails = () => {
    setSelectedOrder(null);
    setActionError("");
    setPrepTime("15");
  };

  return (
    <main className="min-h-screen w-full min-w-0 max-w-full overflow-x-hidden bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-4 sm:px-8">
        <div className="min-w-0">
          <h2 className="text-lg font-black text-black sm:text-xl">
            Orders Management
          </h2>
          <p className="text-xs text-gray-500">Manage all canteen orders</p>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
          A
        </div>
      </header>

      <div className="w-full min-w-0 p-4 sm:p-6 lg:p-8">
        {/* Page Heading */}
        <div className="mb-7">
          <h3 className="text-2xl font-black text-black">All Orders</h3>
          <p className="mt-1 text-sm text-gray-500">
            Review and manage student orders.
          </p>
        </div>

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[
            {
              label: "Total Orders",
              value: orders.length,
              icon: ShoppingBag,
            },
            {
              label: "Pending",
              value: orders.filter((o) => o.status === "pending").length,
              icon: Clock,
            },
            {
              label: "Preparing",
              value: orders.filter((o) => o.status === "preparing").length,
              icon: ChefHat,
            },
            {
              label: "Completed",
              value: orders.filter((o) => o.status === "completed").length,
              icon: CheckCircle,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="min-w-0 rounded-2xl border border-gray-200 bg-white p-3 sm:p-4"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-gray-500">
                    {item.label}
                  </span>

                  <Icon size={18} className="shrink-0 text-gray-500" />
                </div>

                <p className="mt-3 text-2xl font-black text-black">
                  {loading ? "..." : item.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Order List */}
        <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white">
          {/* Search and Filters */}
          <div className="space-y-4 border-b border-gray-100 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-black text-black">Order List</h3>

              <span className="text-xs text-gray-500">
                {filteredOrders.length} orders found
              </span>
            </div>

            {/* Search */}
            <div className="relative w-full max-w-md">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search order ID, student or registration..."
                className="w-full min-w-0 rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-black"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                    activeFilter === filter
                      ? "bg-black text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Responsive Table */}
          <div className="w-full max-w-full overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-5 py-4">Order ID</th>
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Items</th>
                  <th className="px-5 py-4">Total</th>
                  <th className="px-5 py-4">Time</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-12 text-center text-sm text-gray-500"
                    >
                      Loading orders...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="7" className="px-5 py-12 text-center">
                      <p className="text-sm text-red-600">{error}</p>
                      <button
                        onClick={fetchOrders}
                        className="mt-3 rounded-full bg-black px-5 py-2 text-xs font-bold text-white"
                      >
                        Try Again
                      </button>
                    </td>
                  </tr>
                ) : filteredOrders.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-12 text-center text-sm text-gray-400"
                    >
                      No orders found.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order._id} className="text-sm">
                      <td className="px-5 py-4 font-bold text-black">
                        {formatOrderId(order._id)}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-black">
                          {getStudentName(order)}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {getRegistrationNumber(order)}
                        </p>
                      </td>

                      <td className="max-w-[180px] px-5 py-4 text-gray-600">
                        {getOrderItems(order)}
                      </td>

                      <td className="px-5 py-4 font-semibold text-black">
                        Rs.{" "}
                        {Number(order.totalAmount || 0).toLocaleString("en-PK")}
                      </td>

                      <td className="px-5 py-4 text-gray-500">
                        {formatOrderTime(order.createdAt)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${
                            statusStyle[order.status] ||
                            "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {formatStatus(order.status)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedOrder(order);
                            setActionError("");
                            setPrepTime("15");
                          }}
                          className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-black transition hover:bg-gray-100"
                        >
                          <Eye size={15} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm">
          <div className="flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-100 px-4 py-4 sm:px-5">
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-gray-900">
                  Order Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Order ID: {formatOrderId(selectedOrder._id)}
                </p>
              </div>

              <button
                onClick={closeOrderDetails}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-gray-200"
              >
                <X size={17} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="min-h-0 overflow-y-auto">
              <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2 sm:p-5">
                {/* Student Information */}
                <div className="min-w-0 space-y-4">
                  <h3 className="text-sm font-bold text-gray-900">
                    Student Information
                  </h3>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">Student Name</p>
                    <p className="mt-1 break-words text-sm font-semibold text-gray-900">
                      {getStudentName(selectedOrder)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">Registration Number</p>
                    <p className="mt-1 break-words text-sm font-semibold text-gray-900">
                      {getRegistrationNumber(selectedOrder)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">Ordered Items</p>
                    <p className="mt-1 break-words text-sm font-semibold text-gray-900">
                      {getOrderItems(selectedOrder)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl border border-gray-200 p-3">
                    <div>
                      <p className="text-xs text-gray-500">Total Bill</p>
                      <p className="mt-1 text-lg font-extrabold text-gray-900">
                        Rs.{" "}
                        {Number(selectedOrder.totalAmount || 0).toLocaleString(
                          "en-PK",
                        )}
                      </p>
                    </div>

                    <div className="min-w-0 text-right">
                      <p className="text-xs text-gray-500">Order Time</p>
                      <p className="mt-1 break-words text-sm font-semibold text-gray-900">
                        {formatOrderTime(selectedOrder.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">Payment Method</p>
                    <p className="mt-1 text-sm font-semibold capitalize text-gray-900">
                      {selectedOrder.paymentMethod || "N/A"}
                    </p>
                  </div>
                </div>

                {/* Order Management */}
                <div className="min-w-0 space-y-4">
                  <h3 className="text-sm font-bold text-gray-900">
                    Order Management
                  </h3>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">Current Status</p>
                    <p className="mt-1 text-sm font-bold text-gray-900">
                      {formatStatus(selectedOrder.status)}
                    </p>
                  </div>

                  {actionError && (
                    <p className="rounded-lg bg-red-50 p-3 text-xs text-red-600">
                      {actionError}
                    </p>
                  )}

                  {/* Pending Actions */}
                  {selectedOrder.status === "pending" && (
                    <div className="space-y-3">
                      <p className="text-xs leading-5 text-gray-500">
                        Review this order and choose whether to accept or cancel
                        it.
                      </p>

                      <p className="text-sm font-bold text-gray-900">
                        Preparation Time
                      </p>

                      <select
                        value={prepTime}
                        onChange={(e) => setPrepTime(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-black"
                      >
                        <option value="5">5 Minutes</option>
                        <option value="10">10 Minutes</option>
                        <option value="15">15 Minutes</option>
                        <option value="20">20 Minutes</option>
                        <option value="25">25 Minutes</option>
                        <option value="30">30 Minutes</option>
                      </select>

                      <button
                        disabled={actionLoading}
                        onClick={() =>
                          updateOrderStatus(selectedOrder._id, "accepted", {
                            estimatedPreparationTime: Number(prepTime),
                          })
                        }
                        className="w-full rounded-lg bg-black px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-50"
                      >
                        {actionLoading ? "Please wait..." : "Confirm & Accept"}
                      </button>

                      <button
                        disabled={actionLoading}
                        onClick={() => cancelOrder(selectedOrder._id)}
                        className="w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                      >
                        Cancel Order
                      </button>
                    </div>
                  )}

                  {/* Accepted */}
                  {selectedOrder.status === "accepted" && (
                    <div className="space-y-3 rounded-xl border border-purple-100 bg-purple-50 p-3">
                      <p className="text-sm font-bold text-purple-800">
                        Order Accepted
                      </p>

                      <p className="text-xs text-purple-700">
                        Estimated Preparation Time:{" "}
                        {selectedOrder.estimatedPreparationTime
                          ? `${selectedOrder.estimatedPreparationTime} minutes`
                          : "Not set"}
                      </p>

                      <button
                        disabled={actionLoading}
                        onClick={() =>
                          updateOrderStatus(selectedOrder._id, "preparing")
                        }
                        className="w-full rounded-lg bg-black px-3 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-50"
                      >
                        {actionLoading ? "Please wait..." : "Start Preparing"}
                      </button>

                      <button
                        disabled={actionLoading}
                        onClick={() => cancelOrder(selectedOrder._id)}
                        className="w-full rounded-lg border border-red-200 bg-white px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        Cancel Order
                      </button>
                    </div>
                  )}

                  {/* Preparing */}
                  {selectedOrder.status === "preparing" && (
                    <div className="space-y-3 rounded-xl border border-blue-100 bg-blue-50 p-3">
                      <p className="text-sm font-bold text-blue-800">
                        Order is Being Prepared
                      </p>

                      <p className="text-xs text-blue-700">
                        Estimated Time:{" "}
                        {selectedOrder.estimatedPreparationTime
                          ? `${selectedOrder.estimatedPreparationTime} minutes`
                          : "Not set"}
                      </p>

                      <button
                        disabled={actionLoading}
                        onClick={() =>
                          updateOrderStatus(selectedOrder._id, "completed")
                        }
                        className="w-full rounded-lg bg-black px-3 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-50"
                      >
                        {actionLoading ? "Please wait..." : "Mark as Completed"}
                      </button>
                    </div>
                  )}

                  {/* Completed */}
                  {selectedOrder.status === "completed" && (
                    <div className="rounded-xl bg-green-50 p-3 text-sm font-semibold text-green-700">
                      Order completed successfully.
                    </div>
                  )}

                  {/* Cancelled */}
                  {selectedOrder.status === "cancelled" && (
                    <div className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">
                      This order has been cancelled.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="shrink-0 border-t border-gray-100 px-4 py-3 text-right sm:px-5">
              <button
                onClick={closeOrderDetails}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Orders;
