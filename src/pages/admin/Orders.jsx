import { useEffect, useState } from "react";
import {
  ShoppingBag,
  Search,
  Clock,
  CheckCircle,
  ChefHat,
  Eye,
  X,
} from "lucide-react";

function Orders() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showPrepTime, setShowPrepTime] = useState(false);
  const [prepTime, setPrepTime] = useState("15");
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const [orders, setOrders] = useState([
    {
      id: "NUC-001",
      student: "Ali Khan",
      reg: "252-NUN-001",
      items: "Chicken Burger × 2",
      total: 850,
      status: "Pending",
      time: "10:30 AM",
    },
    {
      id: "NUC-002",
      student: "Ahmed Ali",
      reg: "252-NUN-002",
      items: "Pizza × 1, Fries × 1",
      total: 1200,
      status: "Preparing",
      time: "10:45 AM",
    },
    {
      id: "NUC-003",
      student: "Sara Khan",
      reg: "252-NUN-003",
      items: "Cold Coffee × 2",
      total: 350,
      status: "Ready",
      time: "11:00 AM",
    },
    {
      id: "NUC-004",
      student: "Usman Khan",
      reg: "252-NUN-004",
      items: "Zinger Burger × 1",
      total: 550,
      status: "Completed",
      time: "11:15 AM",
    },
    {
      id: "NUC-005",
      student: "Hassan Ali",
      reg: "252-NUN-005",
      items: "Samosa × 3",
      total: 300,
      status: "Pending",
      time: "11:20 AM",
    },
  ]);

  // Load student order
  useEffect(() => {
    const savedOrder = JSON.parse(
      localStorage.getItem("canteenOrder") || "null",
    );

    if (!savedOrder) return;

    const studentOrder = {
      ...savedOrder,
      student: savedOrder.customer?.fullName || "Student",
      reg: savedOrder.customer?.registrationNumber || "N/A",
      items:
        savedOrder.items
          ?.map(
            (item) => `${item.name || item.title || "Item"} × ${item.quantity}`,
          )
          .join(", ") || "Order Items",
      time: savedOrder.date || "Just Now",
    };

    setOrders((prevOrders) => [
      studentOrder,
      ...prevOrders.filter((order) => order.id !== studentOrder.id),
    ]);
  }, []);

  // Update order status
  const updateOrderStatus = (orderId, newStatus, extraData = {}) => {
    const updatedData = {
      status: newStatus,
      ...extraData,
    };

    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, ...updatedData } : order,
      ),
    );

    setSelectedOrder((prev) => (prev ? { ...prev, ...updatedData } : null));

    const savedOrder = JSON.parse(
      localStorage.getItem("canteenOrder") || "null",
    );

    if (savedOrder?.id === orderId) {
      localStorage.setItem(
        "canteenOrder",
        JSON.stringify({
          ...savedOrder,
          ...updatedData,
        }),
      );
    }
  };

  const filters = [
    "All",
    "Pending",
    "Preparing",
    "Ready",
    "Completed",
    "Rejected",
  ];

  // Search and filter orders
  const filteredOrders = orders.filter((order) => {
    const matchesFilter =
      activeFilter === "All" || order.status === activeFilter;

    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.student.toLowerCase().includes(search.toLowerCase()) ||
      order.reg.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const statusStyle = {
    Pending: "bg-yellow-100 text-yellow-700",
    Preparing: "bg-blue-100 text-blue-700",
    Ready: "bg-green-100 text-green-700",
    Completed: "bg-gray-100 text-gray-700",
    Rejected: "bg-red-100 text-red-700",
  };

  const closeOrderDetails = () => {
    setSelectedOrder(null);
    setShowPrepTime(false);
    setShowRejectForm(false);
    setRejectReason("");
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
              value: orders.filter((o) => o.status === "Pending").length,
              icon: Clock,
            },
            {
              label: "Preparing",
              value: orders.filter((o) => o.status === "Preparing").length,
              icon: ChefHat,
            },
            {
              label: "Completed",
              value: orders.filter((o) => o.status === "Completed").length,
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
                  {item.value}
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
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="text-sm">
                    <td className="px-5 py-4 font-bold text-black">
                      {order.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-black">
                        {order.student}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">{order.reg}</p>
                    </td>

                    <td className="max-w-[180px] px-5 py-4 text-gray-600">
                      {order.items}
                    </td>

                    <td className="px-5 py-4 font-semibold text-black">
                      Rs. {order.total}
                    </td>

                    <td className="px-5 py-4 text-gray-500">{order.time}</td>

                    <td className="px-5 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${
                          statusStyle[order.status] ||
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedOrder(order);
                          setShowPrepTime(false);
                          setShowRejectForm(false);
                          setRejectReason("");
                        }}
                        className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-black transition hover:bg-gray-100"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-12 text-center text-sm text-gray-400"
                    >
                      No orders found.
                    </td>
                  </tr>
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
                  Order ID: {selectedOrder.id}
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
                      {selectedOrder.student}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">Registration Number</p>

                    <p className="mt-1 break-words text-sm font-semibold text-gray-900">
                      {selectedOrder.reg}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">Ordered Items</p>

                    <p className="mt-1 break-words text-sm font-semibold text-gray-900">
                      {selectedOrder.items}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl border border-gray-200 p-3">
                    <div>
                      <p className="text-xs text-gray-500">Total Bill</p>

                      <p className="mt-1 text-lg font-extrabold text-gray-900">
                        Rs. {selectedOrder.total}
                      </p>
                    </div>

                    <div className="min-w-0 text-right">
                      <p className="text-xs text-gray-500">Order Time</p>

                      <p className="mt-1 break-words text-sm font-semibold text-gray-900">
                        {selectedOrder.time}
                      </p>
                    </div>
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
                      {selectedOrder.status}
                    </p>
                  </div>

                  {/* Pending Actions */}
                  {selectedOrder.status === "Pending" && (
                    <>
                      {!showPrepTime ? (
                        <div className="space-y-3">
                          <p className="text-xs leading-5 text-gray-500">
                            Review this order and choose whether to accept or
                            reject it.
                          </p>

                          <button
                            onClick={() => setShowPrepTime(true)}
                            className="w-full rounded-lg bg-black px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
                          >
                            Accept Order
                          </button>

                          <button
                            onClick={() => {
                              setShowRejectForm(true);
                              setShowPrepTime(false);
                            }}
                            className="w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                          >
                            Reject Order
                          </button>
                        </div>
                      ) : (
                        <div className="rounded-xl border border-gray-200 p-3">
                          <p className="text-sm font-bold text-gray-900">
                            Preparation Time
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            Set the estimated time for this order.
                          </p>

                          <select
                            value={prepTime}
                            onChange={(e) => setPrepTime(e.target.value)}
                            className="mt-3 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-black"
                          >
                            <option value="5">5 Minutes</option>
                            <option value="10">10 Minutes</option>
                            <option value="15">15 Minutes</option>
                            <option value="20">20 Minutes</option>
                            <option value="25">25 Minutes</option>
                            <option value="30">30 Minutes</option>
                          </select>

                          <button
                            onClick={() => {
                              updateOrderStatus(selectedOrder.id, "Preparing", {
                                estimatedTime: `${prepTime} minutes`,
                              });

                              setShowPrepTime(false);
                            }}
                            className="mt-3 w-full rounded-lg bg-black px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
                          >
                            Confirm & Accept
                          </button>

                          <button
                            onClick={() => setShowPrepTime(false)}
                            className="mt-2 w-full py-1.5 text-xs font-semibold text-gray-500 hover:text-black"
                          >
                            Cancel
                          </button>
                        </div>
                      )}

                      {/* Reject Form */}
                      {showRejectForm && (
                        <div className="rounded-xl border border-red-100 bg-red-50 p-3">
                          <p className="text-sm font-bold text-gray-900">
                            Rejection Reason
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            Tell the student why this order cannot be accepted.
                          </p>

                          <textarea
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="Enter rejection reason..."
                            rows={3}
                            className="mt-3 w-full resize-none rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-red-400"
                          />

                          <button
                            disabled={!rejectReason.trim()}
                            onClick={() => {
                              updateOrderStatus(selectedOrder.id, "Rejected", {
                                rejectionReason: rejectReason.trim(),
                              });

                              setShowRejectForm(false);
                              setRejectReason("");
                            }}
                            className="mt-3 w-full rounded-lg bg-red-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            Confirm Rejection
                          </button>

                          <button
                            onClick={() => {
                              setShowRejectForm(false);
                              setRejectReason("");
                            }}
                            className="mt-2 w-full py-1.5 text-xs font-semibold text-gray-500 hover:text-black"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </>
                  )}

                  {/* Preparing */}
                  {selectedOrder.status === "Preparing" && (
                    <div className="rounded-xl border border-blue-100 bg-blue-50 p-3">
                      <p className="text-sm font-bold text-blue-800">
                        Order Accepted
                      </p>

                      <p className="mt-2 text-xs text-blue-700">
                        Estimated Time:{" "}
                        {selectedOrder.estimatedTime || "Not set"}
                      </p>
                    </div>
                  )}

                  {/* Rejected */}
                  {selectedOrder.status === "Rejected" && (
                    <div className="rounded-xl border border-red-100 bg-red-50 p-3">
                      <p className="text-sm font-bold text-red-700">
                        Order Rejected
                      </p>

                      <p className="mt-2 text-xs font-medium text-gray-500">
                        Rejection Reason
                      </p>

                      <p className="mt-1 break-words text-sm text-gray-800">
                        {selectedOrder.rejectionReason || "No reason provided."}
                      </p>
                    </div>
                  )}

                  {/* Ready */}
                  {selectedOrder.status === "Ready" && (
                    <div className="rounded-xl bg-green-50 p-3 text-sm font-semibold text-green-700">
                      Order is ready for pickup.
                    </div>
                  )}

                  {/* Completed */}
                  {selectedOrder.status === "Completed" && (
                    <div className="rounded-xl bg-gray-100 p-3 text-sm font-semibold text-gray-700">
                      Order completed successfully.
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
