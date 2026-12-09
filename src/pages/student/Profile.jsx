import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  GraduationCap,
  Mail,
  Phone,
  Pencil,
  ShoppingBag,
  Clock,
  ArrowRight,
  Settings,
  LogOut,
  ShieldCheck,
  X,
  Save,
} from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  const navigate = useNavigate();
  const { student, logout } = useAuth();

  const getProfileData = (studentData = {}) => ({
    fullName: studentData.fullName || "",
    registrationNumber:
      studentData.registration_no || studentData.registrationNumber || "",
    email: studentData.email || "",
    contactNumber: studentData.contactNumber || "",
    department: studentData.department || "Computer Science",
    semester: studentData.semester || "3rd Semester",
  });

  const [profile, setProfile] = useState(() => getProfileData(student));

  const [formData, setFormData] = useState(profile);

  // LOAD STUDENT PROFILE
  useEffect(() => {
    let isMounted = true;

    const loadProfile = async () => {
      try {
        setIsLoading(true);
        setProfileError("");

        const response = await api.get("/auth/student/me");

        const studentData =
          response.data.student ||
          response.data.user ||
          response.data.data?.student ||
          response.data.data ||
          response.data;

        if (isMounted) {
          const formattedProfile = getProfileData(studentData);
          setProfile(formattedProfile);
          setFormData(formattedProfile);
        }
      } catch (error) {
        console.error("Profile loading error:", error);

        if (isMounted) {
          setProfileError(
            error.response?.data?.message ||
              "Unable to load your profile. Please try again.",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  // LOGOUT
  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SAVE PROFILE
  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setIsSaving(true);
      setSaveMessage("");
      setProfileError("");

      const response = await api.put("/student/profile", {
        fullName: formData.fullName,
        registration_no: formData.registrationNumber,
        email: formData.email,
        contactNumber: formData.contactNumber,
      });

      const updatedStudent = response.data.student;

      const updatedProfile = getProfileData({
        ...updatedStudent,
        department: updatedStudent.department || profile.department,
        semester: updatedStudent.semester || profile.semester,
      });

      setProfile(updatedProfile);
      setFormData(updatedProfile);
      setIsEditing(false);
      setSaveMessage("Profile updated successfully.");
    } catch (error) {
      console.error("Profile update error:", error);

      setProfileError(
        error.response?.data?.message ||
          "Unable to update your profile. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const profileFields = [
    {
      label: "Full Name",
      value: profile.fullName,
      icon: UserRound,
    },
    {
      label: "Registration Number",
      value: profile.registrationNumber,
      icon: GraduationCap,
    },
    {
      label: "Email Address",
      value: profile.email,
      icon: Mail,
    },
    {
      label: "Contact Number",
      value: profile.contactNumber,
      icon: Phone,
    },
    {
      label: "Department",
      value: profile.department,
      icon: GraduationCap,
    },
    {
      label: "Semester",
      value: profile.semester,
      icon: GraduationCap,
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-10 md:px-8">
        <div className="mx-auto max-w-6xl">
          {/* PAGE HEADING */}
          <div className="mb-8">
            <p className="text-sm font-semibold text-gray-500">
              Home / Student Profile
            </p>

            <h1 className="mt-3 text-3xl font-black tracking-tight text-black md:text-4xl">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-gray-500 md:text-base">
              Manage your personal information and account.
            </p>
          </div>

          {profileError && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {profileError}
            </div>
          )}

          {saveMessage && (
            <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {saveMessage}
            </div>
          )}

          {/* PROFILE HEADER */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm"
          >
            <div className="h-32 bg-black md:h-40" />

            <div className="px-5 pb-7 md:px-9">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-end gap-4">
                  <div className="-mt-12 flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border-4 border-white bg-gray-100 text-black shadow-md">
                    <UserRound size={43} strokeWidth={1.5} />
                  </div>

                  <div className="pb-2">
                    <h2 className="text-xl font-extrabold text-black md:text-2xl">
                      {isLoading
                        ? "Loading..."
                        : profile.fullName || "Student Name"}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      {profile.registrationNumber || "Registration Number"}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setFormData(profile);
                    setProfileError("");
                    setSaveMessage("");
                    setIsEditing(true);
                  }}
                  disabled={isLoading}
                  className="flex items-center justify-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Pencil size={16} />
                  Edit Profile
                </button>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded-full bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-700">
                  Northern University
                </span>

                <span className="rounded-full bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-700">
                  {profile.department}
                </span>
              </div>
            </div>
          </motion.section>

          {/* MAIN CONTENT */}
          <div className="mt-8 grid gap-7 lg:grid-cols-3">
            {/* PERSONAL INFORMATION */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2 md:p-8">
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-black">
                    Personal Information
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Your student account details
                  </p>
                </div>

                <div className="rounded-xl bg-gray-100 p-3">
                  <UserRound size={21} />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {profileFields.map((field) => {
                  const Icon = field.icon;

                  return (
                    <div key={field.label}>
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                        {field.label}
                      </p>

                      <div className="flex items-center gap-3">
                        <Icon size={19} className="shrink-0 text-gray-500" />

                        <p className="break-all text-sm font-semibold text-gray-800">
                          {field.value || "Not added yet"}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* QUICK LINKS */}
            <section className="space-y-5">
              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-extrabold text-black">
                  Quick Actions
                </h2>

                <div className="space-y-3">
                  <Link
                    to="/orders"
                    className="flex items-center justify-between rounded-2xl bg-gray-50 p-4 transition hover:bg-gray-100"
                  >
                    <div className="flex items-center gap-3">
                      <ShoppingBag size={20} />
                      <span className="text-sm font-bold">My Orders</span>
                    </div>
                    <ArrowRight size={18} />
                  </Link>

                  <Link
                    to="/menu"
                    className="flex items-center justify-between rounded-2xl bg-gray-50 p-4 transition hover:bg-gray-100"
                  >
                    <div className="flex items-center gap-3">
                      <Clock size={20} />
                      <span className="text-sm font-bold">Explore Menu</span>
                    </div>
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-gray-100 p-3">
                    <ShieldCheck size={22} />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-black">
                      Account Security
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Account settings
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-gray-500">
                  Your account security and password settings will be available
                  here.
                </p>
              </div>
            </section>
          </div>

          {/* EDIT PROFILE MODAL */}
          {isEditing && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 py-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl md:p-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-black">
                      Edit Profile
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Update your student information
                    </p>
                  </div>

                  <button
                    onClick={() => setIsEditing(false)}
                    className="rounded-full bg-gray-100 p-2 transition hover:bg-gray-200"
                    aria-label="Close edit profile"
                  >
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleSave} className="space-y-4">
                  {[
                    { name: "fullName", label: "Full Name", type: "text" },
                    {
                      name: "registrationNumber",
                      label: "Registration Number",
                      type: "text",
                    },
                    { name: "email", label: "Email Address", type: "email" },
                    {
                      name: "contactNumber",
                      label: "Contact Number",
                      type: "tel",
                    },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        {field.label}
                      </label>

                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name] || ""}
                        onChange={handleChange}
                        required
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-black"
                      />
                    </div>
                  ))}

                  <div className="flex flex-col gap-3 pt-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      disabled={isSaving}
                      className="flex-1 rounded-full border border-gray-200 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={isSaving}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black py-3 text-sm font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Save size={17} />
                      {isSaving ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6">
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-red-200 px-5 py-3.5 text-sm font-bold text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Profile;
