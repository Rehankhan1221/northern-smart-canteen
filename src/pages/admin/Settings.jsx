import { useState } from "react";
import {
  UserRound,
  Bell,
  Store,
  Save,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const defaultSettings = {
  name: "Admin",
  email: "admin@northern.edu.pk",
  canteenName: "Northern University Smart Canteen",
  contact: "",
  notifications: true,
};

function Settings() {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const [settings, setSettings] = useState(() => {
    try {
      const storedSettings = localStorage.getItem("canteenAdminSettings");
      return storedSettings
        ? { ...defaultSettings, ...JSON.parse(storedSettings) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();

    localStorage.setItem("canteenAdminSettings", JSON.stringify(settings));
    setSaved(true);
  };

  // BACKEND LOGOUT
  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      setLogoutError("");

      await api.post("/auth/staff/logout", {}, { authRole: "staff" });
    } catch (error) {
      console.error("Logout API error:", error);
      setLogoutError(
        "Server logout could not be completed. Your local session will still be cleared.",
      );
    } finally {
      localStorage.removeItem("staffToken");
      localStorage.removeItem("staffUser");
      localStorage.removeItem("adminToken");

      navigate("/", { replace: true });
      setLoggingOut(false);
    }
  };

  return (
    <main className="min-h-screen w-full min-w-0 max-w-full overflow-x-hidden bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white px-4 py-4 sm:px-8">
        <div>
          <p className="text-xs text-gray-500">Admin Panel / Settings</p>

          <h1 className="mt-1 text-xl font-black text-black sm:text-2xl">
            Settings
          </h1>

          <p className="mt-1 text-xs text-gray-500">
            Manage your admin account and canteen preferences.
          </p>
        </div>
      </header>

      <div className="w-full min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto w-full max-w-5xl">
          <form onSubmit={handleSave} className="space-y-5 sm:space-y-6">
            {/* Admin Profile */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-gray-100 p-3">
                  <UserRound size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">Admin Profile</h3>
                  <p className="text-xs text-gray-500 sm:text-sm">
                    Your account information
                  </p>
                </div>
              </div>

              <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Admin Name
                  </label>

                  <input
                    name="name"
                    value={settings.name}
                    onChange={handleChange}
                    className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                  />
                </div>

                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={settings.email}
                    onChange={handleChange}
                    className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                  />
                </div>
              </div>
            </section>

            {/* Canteen Information */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-gray-100 p-3">
                  <Store size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Canteen Information
                  </h3>

                  <p className="text-xs text-gray-500 sm:text-sm">
                    Basic canteen details
                  </p>
                </div>
              </div>

              <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Canteen Name
                  </label>

                  <input
                    name="canteenName"
                    value={settings.canteenName}
                    onChange={handleChange}
                    className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                  />
                </div>

                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Contact Number
                  </label>

                  <input
                    name="contact"
                    value={settings.contact}
                    onChange={handleChange}
                    placeholder="Enter contact number"
                    className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                  />
                </div>
              </div>
            </section>

            {/* Notifications */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="shrink-0 rounded-xl bg-gray-100 p-3">
                    <Bell size={22} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-900">Notifications</h3>

                    <p className="text-xs text-gray-500 sm:text-sm">
                      Enable order notifications
                    </p>
                  </div>
                </div>

                <input
                  type="checkbox"
                  name="notifications"
                  checked={settings.notifications}
                  onChange={handleChange}
                  className="h-5 w-5 shrink-0 accent-black"
                />
              </div>
            </section>

            {/* Security */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="shrink-0 rounded-xl bg-gray-100 p-3">
                  <ShieldCheck size={22} />
                </div>

                <div className="min-w-0">
                  <h3 className="font-bold text-gray-900">Security</h3>

                  <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                    Your account uses backend authentication and token-based
                    logout.
                  </p>
                </div>
              </div>
            </section>

            {/* Save Button */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="min-h-5 text-sm font-medium text-green-700">
                {saved ? "Settings saved successfully!" : ""}
              </p>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-black px-7 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 sm:w-auto"
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </form>

          {/* Logout Card */}
          <section className="mt-7 flex flex-col justify-between gap-4 rounded-2xl border border-red-100 bg-white p-4 sm:mt-8 sm:flex-row sm:items-center sm:p-7">
            <div>
              <h3 className="font-bold text-gray-900">Logout from Admin</h3>

              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Return to the main portal.
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60 sm:w-auto"
            >
              <LogOut size={18} />
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </section>

          {logoutError && (
            <p className="mt-3 text-sm text-red-600">{logoutError}</p>
          )}
        </div>
      </div>
    </main>
  );
}

export default Settings;
