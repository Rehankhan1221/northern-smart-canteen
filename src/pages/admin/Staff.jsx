import { useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Mail,
  Phone,
  UserRound,
  Users,
  CheckCircle,
  UserX,
  X,
} from "lucide-react";

const initialStaff = [
  {
    id: 1,
    name: "Ali Khan",
    email: "ali@nu.edu.pk",
    phone: "03001234567",
    role: "Manager",
    active: true,
  },
  {
    id: 2,
    name: "Ahmed Raza",
    email: "ahmed@nu.edu.pk",
    phone: "03012345678",
    role: "Chef",
    active: true,
  },
  {
    id: 3,
    name: "Sara Khan",
    email: "sara@nu.edu.pk",
    phone: "03123456789",
    role: "Cashier",
    active: false,
  },
];

function Staff() {
  const [staff, setStaff] = useState(initialStaff);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Staff",
  });

  const filteredStaff = staff.filter((member) =>
    `${member.name} ${member.email} ${member.role}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const openAddForm = () => {
    setEditingId(null);

    setFormData({
      name: "",
      email: "",
      phone: "",
      role: "Staff",
    });

    setShowForm(true);
  };

  const openEditForm = (member) => {
    setEditingId(member.id);

    setFormData({
      name: member.name,
      email: member.email,
      phone: member.phone,
      role: member.role,
    });

    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setStaff((prev) =>
        prev.map((member) =>
          member.id === editingId ? { ...member, ...formData } : member,
        ),
      );
    } else {
      setStaff((prev) => [
        ...prev,
        {
          ...formData,
          id: Date.now(),
          active: true,
        },
      ]);
    }

    setShowForm(false);
  };

  const toggleStatus = (id) => {
    setStaff((prev) =>
      prev.map((member) =>
        member.id === id ? { ...member, active: !member.active } : member,
      ),
    );
  };

  const deleteStaff = (id) => {
    if (window.confirm("Are you sure you want to delete this staff member?")) {
      setStaff((prev) => prev.filter((member) => member.id !== id));
    }
  };

  const stats = [
    {
      label: "Total Staff",
      value: staff.length,
      icon: Users,
    },
    {
      label: "Active Staff",
      value: staff.filter((member) => member.active).length,
      icon: CheckCircle,
    },
    {
      label: "Inactive Staff",
      value: staff.filter((member) => !member.active).length,
      icon: UserX,
    },
  ];

  return (
    <main className="min-h-screen w-full min-w-0 max-w-full overflow-x-hidden bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-4 sm:px-8">
        <div className="min-w-0">
          <h1 className="text-lg font-black text-black sm:text-2xl">
            Staff Management
          </h1>

          <p className="mt-1 text-xs text-gray-500">
            Manage your canteen team members
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex shrink-0 items-center gap-2 rounded-full bg-black px-3 py-3 text-xs font-bold text-white transition hover:bg-gray-800 sm:px-5 sm:text-sm"
        >
          <Plus size={17} />
          <span className="hidden sm:inline">Add Staff</span>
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

        {/* Team Members */}
        <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white">
          {/* Search */}
          <div className="space-y-4 border-b border-gray-100 p-4 sm:p-5">
            <div>
              <h3 className="font-black text-black">Team Members</h3>

              <p className="mt-1 text-xs text-gray-500">
                Search and manage your staff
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
                placeholder="Search name, email or role..."
                className="w-full min-w-0 rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-black"
              />
            </div>
          </div>

          {/* Responsive Table */}
          <div className="w-full max-w-full overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Staff Member</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Role</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredStaff.map((member) => (
                  <tr
                    key={member.id}
                    className="text-sm transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100">
                          <UserRound size={20} />
                        </div>

                        <div>
                          <p className="font-bold text-black">{member.name}</p>

                          <p className="mt-1 text-xs text-gray-500">
                            {member.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="space-y-2 text-xs text-gray-600">
                        <p className="flex items-center gap-2">
                          <Mail size={13} className="shrink-0" />
                          {member.email}
                        </p>

                        <p className="flex items-center gap-2">
                          <Phone size={13} className="shrink-0" />
                          {member.phone}
                        </p>
                      </div>
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-700">
                      {member.role}
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => toggleStatus(member.id)}
                        className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ${
                          member.active
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {member.active ? "Active" : "Inactive"}
                      </button>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openEditForm(member)}
                          aria-label="Edit staff"
                          className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => deleteStaff(member.id)}
                          aria-label="Delete staff"
                          className="rounded-lg border border-gray-200 p-2 text-red-500 transition hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredStaff.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-12 text-center text-sm text-gray-500"
                    >
                      No staff members found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
            Showing {filteredStaff.length} of {staff.length} staff members
          </div>
        </section>
      </div>

      {/* Add / Edit Modal */}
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
                  {editingId ? "Edit Staff Member" : "Add New Staff"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Enter staff information below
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

            {/* Form Fields */}
            <div className="min-h-0 space-y-4 overflow-y-auto p-5 sm:p-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <input
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  placeholder="Enter full name"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  placeholder="staff@nu.edu.pk"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Phone Number
                </label>

                <input
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone: e.target.value,
                    })
                  }
                  placeholder="03XXXXXXXXX"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Staff Role
                </label>

                <select
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      role: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                >
                  {["Manager", "Chef", "Cashier", "Staff"].map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex shrink-0 gap-3 border-t border-gray-100 p-5 sm:p-6">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 rounded-full border border-gray-200 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex-1 rounded-full bg-black py-3 text-sm font-bold text-white transition hover:bg-gray-800"
              >
                {editingId ? "Save Changes" : "Add Staff"}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}

export default Staff;
