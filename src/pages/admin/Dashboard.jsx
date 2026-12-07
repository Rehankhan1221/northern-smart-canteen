import {
  ShoppingBag,
  Clock,
  ChefHat,
  CheckCircle,
  TrendingUp,
  Plus,
  ArrowUpRight,
  Utensils,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

function Dashboard() {
  const stats = [
    {
      title: "Total Orders",
      value: "128",
      icon: ShoppingBag,
      detail: "All time orders",
    },
    {
      title: "Pending Orders",
      value: "12",
      icon: Clock,
      detail: "Waiting for acceptance",
    },
    {
      title: "Preparing",
      value: "08",
      icon: ChefHat,
      detail: "Currently in kitchen",
    },
    {
      title: "Completed",
      value: "108",
      icon: CheckCircle,
      detail: "Successfully completed",
    },
  ];

  const recentOrders = [
    {
      id: "NUC-001",
      student: "Ali Khan",
      items: "2 Items",
      total: "Rs. 850",
      status: "Pending",
    },
    {
      id: "NUC-002",
      student: "Ahmed Ali",
      items: "3 Items",
      total: "Rs. 1,200",
      status: "Preparing",
    },
    {
      id: "NUC-003",
      student: "Sara Khan",
      items: "1 Item",
      total: "Rs. 350",
      status: "Ready",
    },
    {
      id: "NUC-004",
      student: "Usman Khan",
      items: "4 Items",
      total: "Rs. 1,500",
      status: "Completed",
    },
  ];

  return (
    <main className="min-h-screen w-full min-w-0 max-w-full overflow-x-hidden bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-4 sm:px-8">
        <div>
          <h2 className="text-lg font-black text-black sm:text-xl">
            Dashboard
          </h2>
          <p className="text-xs text-gray-500">Welcome back, Admin!</p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
          A
        </div>
      </header>

      <div className="p-4 sm:p-6 lg:p-8">
        {/* Overview */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-black text-black">Overview</h3>
            <p className="mt-1 text-sm text-gray-500">
              Here's what's happening in your canteen today.
            </p>
          </div>

          <Link
            to="/admin/products"
            className="flex items-center gap-2 rounded-full bg-black px-5 py-3 text-xs font-bold text-white transition hover:bg-gray-800"
          >
            <Plus size={16} />
            Add Product
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {" "}
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-gray-100 p-3 text-black">
                    <Icon size={21} />
                  </div>
                  <ArrowUpRight size={18} className="text-gray-400" />
                </div>

                <h4 className="mt-5 text-sm font-semibold text-gray-500">
                  {stat.title}
                </h4>

                <p className="mt-1 text-3xl font-black text-black">
                  {stat.value}
                </p>

                <p className="mt-2 text-xs text-gray-400">{stat.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Recent Orders */}
        <section className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
            <div>
              <h3 className="font-black text-black">Recent Orders</h3>
              <p className="mt-1 text-xs text-gray-500">
                Latest canteen orders
              </p>
            </div>

            <Link
              to="/admin/orders"
              className="text-xs font-bold text-black underline underline-offset-4"
            >
              View All
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-bold">Order ID</th>
                  <th className="px-5 py-4 font-bold">Student</th>
                  <th className="px-5 py-4 font-bold">Items</th>
                  <th className="px-5 py-4 font-bold">Total</th>
                  <th className="px-5 py-4 font-bold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="text-sm">
                    <td className="px-5 py-4 font-bold text-black">
                      {order.id}
                    </td>

                    <td className="px-5 py-4 text-gray-600">{order.student}</td>

                    <td className="px-5 py-4 text-gray-600">{order.items}</td>

                    <td className="px-5 py-4 font-semibold text-black">
                      {order.total}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          order.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : order.status === "Preparing"
                              ? "bg-blue-100 text-blue-700"
                              : order.status === "Ready"
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mt-8">
          <h3 className="mb-4 text-lg font-black text-black">Quick Actions</h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              to="/admin/orders"
              className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-black hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-gray-100 p-3">
                  <ShoppingBag size={20} />
                </div>
                <span className="text-sm font-bold">Manage Orders</span>
              </div>
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/admin/products"
              className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-black hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-gray-100 p-3">
                  <Utensils size={20} />
                </div>
                <span className="text-sm font-bold">Manage Products</span>
              </div>
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/admin/staff"
              className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-black hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-gray-100 p-3">
                  <Users size={20} />
                </div>
                <span className="text-sm font-bold">Staff Management</span>
              </div>
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-10 border-t border-gray-200 pt-5 pb-2 text-center text-xs text-gray-400">
          © 2026 Northern University Smart Canteen. All rights reserved.
        </footer>
      </div>
    </main>
  );
}

export default Dashboard;
