import { useState } from "react";
import { useAdmin } from "../context/AdminContext";
import { formatPrice } from "../utils/helpers";

// ============================================================
// ADMIN LAYOUT
// ============================================================
export const AdminLayout = ({ children, activePage, setPage }) => {
  const { setIsLoggedIn } = useAdmin();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { key: "admin-dashboard", label: "Dashboard", icon: "📊" },
    { key: "admin-add-product", label: "Add Product", icon: "➕" },
    { key: "admin-manage-products", label: "Manage Products", icon: "📦" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside
        className={`${sidebarOpen ? "w-64" : "w-16"} bg-[#0f1e3c] transition-all duration-300 flex flex-col flex-shrink-0`}
      >
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          {sidebarOpen && (
            <span
              className="text-white font-black text-lg"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              TRENDOR
            </span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-white/60 hover:text-white p-1 text-sm"
          >
            {sidebarOpen ? "←" : "→"}
          </button>
        </div>
        {sidebarOpen && (
          <div className="px-4 py-3 border-b border-white/10">
            <p className="text-blue-400 text-xs">Admin Dashboard</p>
          </div>
        )}
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setPage(item.key)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-sm font-semibold ${
                activePage === item.key
                  ? "bg-blue-600 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              {sidebarOpen && item.label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => setPage("home")}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-white/60 hover:bg-white/10 hover:text-white transition-all text-sm font-semibold mb-1"
          >
            <span>🏠</span>
            {sidebarOpen && "View Store"}
          </button>
          <button
            onClick={() => { setIsLoggedIn(false); setPage("home"); }}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-white/60 hover:bg-red-500/20 hover:text-red-400 transition-all text-sm font-semibold"
          >
            <span>🚪</span>
            {sidebarOpen && "Logout"}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="font-black text-gray-900">
            {navItems.find((n) => n.key === activePage)?.label || "Dashboard"}
          </h2>
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            <span className="text-sm text-gray-600 font-medium">Admin User</span>
          </div>
        </div>
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
};

// ============================================================
// ADMIN LOGIN PAGE
// ============================================================
export const AdminLoginPage = ({ setPage }) => {
  const { setIsLoggedIn } = useAdmin();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (email === "admin@trendor.id" && pass === "admin123") {
      setIsLoggedIn(true);
      setPage("admin-dashboard");
    } else {
      setError("Hint: admin@trendor.id / admin123");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f1e3c] to-[#1a3a6e] flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#0f1e3c] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg viewBox="0 0 40 40" fill="white" className="w-8 h-8">
              <polygon points="4,12 36,12 32,18 22,18 22,32 18,32 18,18 8,18" />
            </svg>
          </div>
          <h1
            className="text-2xl font-black text-gray-900"
            style={{ fontFamily: "Playfair Display, Georgia, serif" }}
          >
            Admin Portal
          </h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to manage Trendor</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2 block">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@trendor.id"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2 block">
              Password
            </label>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-sm"
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>
          {error && (
            <p className="text-blue-600 text-sm bg-blue-50 px-4 py-3 rounded-xl font-medium">
              {error}
            </p>
          )}
          <button
            onClick={handleLogin}
            className="w-full bg-[#0f1e3c] text-white py-4 rounded-xl font-black text-sm tracking-wide hover:bg-blue-700 transition-colors"
          >
            Sign In →
          </button>
          <button
            onClick={() => setPage("home")}
            className="w-full text-gray-500 text-sm hover:text-gray-700 py-2 font-medium transition-colors"
          >
            ← Back to Store
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// ADMIN DASHBOARD
// ============================================================
export const AdminDashboard = ({ setPage }) => {
  const { products } = useAdmin();
  const newCount = products.filter((p) => p.isNew).length;
  const avgPrice = Math.round(products.reduce((s, p) => s + p.price, 0) / products.length);

  const stats = [
    { label: "Total Products", value: products.length, icon: "📦", color: "bg-blue-50 text-blue-700 border-blue-100" },
    { label: "New Arrivals", value: newCount, icon: "✨", color: "bg-green-50 text-green-700 border-green-100" },
    { label: "Categories", value: 2, icon: "📁", color: "bg-purple-50 text-purple-700 border-purple-100" },
    { label: "Avg. Price", value: formatPrice(avgPrice), icon: "💰", color: "bg-orange-50 text-orange-700 border-orange-100" },
  ];

  return (
    <div>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((s) => (
          <div key={s.label} className={`${s.color} border rounded-2xl p-5`}>
            <div className="text-2xl mb-3">{s.icon}</div>
            <div className="text-2xl font-black mb-1">{s.value}</div>
            <div className="text-sm font-semibold opacity-80">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Products Table */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-black text-gray-900 text-lg">Recently Added</h3>
          <button
            onClick={() => setPage("admin-manage-products")}
            className="text-blue-600 text-sm font-bold hover:underline"
          >
            View All →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-100">
                {["Product", "Category", "Price", "Status"].map((h) => (
                  <th
                    key={h}
                    className="pb-3 text-xs font-bold text-gray-400 uppercase tracking-wider pr-4"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[...products].reverse().slice(0, 6).map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{p.name}</p>
                        <p className="text-xs text-gray-500">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="capitalize text-sm text-gray-600">{p.category}</span>
                  </td>
                  <td className="py-3 pr-4 font-bold text-gray-900 text-sm">
                    {formatPrice(p.price)}
                  </td>
                  <td className="py-3">
                    {p.isNew ? (
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">
                        New
                      </span>
                    ) : (
                      <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded-full">
                        Active
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// ADMIN ADD PRODUCT
// ============================================================
export const AdminAddProduct = () => {
  const { addProduct } = useAdmin();
  const [form, setForm] = useState({
    name: "", category: "shirts", brand: "", price: "", originalPrice: "",
    description: "", image: "", isNew: false, sizes: [], colors: "",
  });
  const [success, setSuccess] = useState(false);
  const allSizes = ["XS", "S", "M", "L", "XL", "XXL"];

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggleSize = (s) =>
    setForm((f) => ({
      ...f,
      sizes: f.sizes.includes(s) ? f.sizes.filter((x) => x !== s) : [...f.sizes, s],
    }));

  const handleSubmit = () => {
    if (!form.name || !form.price || !form.brand) {
      alert("Please fill in required fields: Name, Brand, and Price.");
      return;
    }
    addProduct({
      ...form,
      price: parseInt(form.price),
      originalPrice: parseInt(form.originalPrice) || parseInt(form.price) * 2,
      image: form.image || "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
      sizes: form.sizes.length ? form.sizes : ["S", "M", "L", "XL"],
      colors: form.colors ? form.colors.split(",").map((c) => c.trim()) : ["White"],
    });
    setSuccess(true);
    setForm({ name: "", category: "shirts", brand: "", price: "", originalPrice: "", description: "", image: "", isNew: false, sizes: [], colors: "" });
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-2xl">
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-5 py-4 rounded-xl mb-6 font-semibold flex items-center gap-2">
          ✅ Product added successfully!
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="grid grid-cols-2 gap-5">
          {/* Product Name */}
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Product Name *
            </label>
            <input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="e.g. Oxford Premium Shirt"
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-blue-500 text-sm"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Category *
            </label>
            <select
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-blue-500 text-sm bg-white"
            >
              <option value="shirts">Shirts</option>
              <option value="tshirts">T-Shirts</option>
            </select>
          </div>

          {/* Brand */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Brand *
            </label>
            <input
              value={form.brand}
              onChange={(e) => set("brand", e.target.value)}
              placeholder="e.g. Calvin Klein Import"
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-blue-500 text-sm"
            />
          </div>

          {/* Selling Price */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Selling Price (Rp) *
            </label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => set("price", e.target.value)}
              placeholder="189000"
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-blue-500 text-sm"
            />
          </div>

          {/* Original Price */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Original Price (Rp)
            </label>
            <input
              type="number"
              value={form.originalPrice}
              onChange={(e) => set("originalPrice", e.target.value)}
              placeholder="350000"
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-blue-500 text-sm"
            />
          </div>

          {/* Description */}
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              rows={3}
              placeholder="Product description..."
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-blue-500 text-sm resize-none"
            />
          </div>

          {/* Image URL */}
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Image URL
            </label>
            <input
              value={form.image}
              onChange={(e) => set("image", e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-blue-500 text-sm"
            />
          </div>

          {/* Colors */}
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Colors (comma-separated)
            </label>
            <input
              value={form.colors}
              onChange={(e) => set("colors", e.target.value)}
              placeholder="White, Blue, Navy"
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-blue-500 text-sm"
            />
          </div>

          {/* Available Sizes */}
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
              Available Sizes
            </label>
            <div className="flex gap-2 flex-wrap">
              {allSizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleSize(s)}
                  className={`w-12 h-12 rounded-xl text-sm font-bold transition-all border-2 ${
                    form.sizes.includes(s)
                      ? "bg-[#0f1e3c] text-white border-[#0f1e3c]"
                      : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* New Arrival Toggle */}
          <div className="col-span-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                className={`w-12 h-6 rounded-full transition-colors ${form.isNew ? "bg-blue-600" : "bg-gray-300"}`}
                onClick={() => set("isNew", !form.isNew)}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full shadow mt-0.5 transition-transform ${
                    form.isNew ? "translate-x-6 ml-0.5" : "ml-0.5"
                  }`}
                ></div>
              </div>
              <span className="font-semibold text-gray-700 text-sm">Mark as New Arrival</span>
            </label>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full mt-6 bg-[#0f1e3c] text-white py-4 rounded-xl font-black text-sm tracking-wide hover:bg-blue-700 transition-colors"
        >
          Add Product →
        </button>
      </div>
    </div>
  );
};

// ============================================================
// ADMIN MANAGE PRODUCTS
// ============================================================
export const AdminManageProducts = () => {
  const { products, deleteProduct, updateProduct } = useAdmin();
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
  );

  const startEdit = (p) => {
    setEditId(p.id);
    setEditName(p.name);
    setEditPrice(p.price);
  };

  const saveEdit = (id) => {
    updateProduct(id, { name: editName, price: parseInt(editPrice) });
    setEditId(null);
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or brand..."
          className="px-4 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-white w-72"
        />
        <p className="text-gray-500 text-sm font-medium">
          {filtered.length} product{filtered.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl">
            <h3 className="font-black text-gray-900 mb-2">Delete Product?</h3>
            <p className="text-gray-500 text-sm mb-6">
              This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => { deleteProduct(confirmDelete); setConfirmDelete(null); }}
                className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 border-2 border-gray-200 text-gray-700 py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {["Product", "Category", "Brand", "Price", "Status", "Actions"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-bold text-gray-400 uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                      />
                      {editId === p.id ? (
                        <input
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="border-2 border-blue-400 rounded-lg px-2 py-1 text-sm font-bold focus:outline-none"
                        />
                      ) : (
                        <div>
                          <p className="font-bold text-gray-900 text-sm leading-tight">{p.name}</p>
                          <p className="text-xs text-gray-400">ID: #{p.id}</p>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-600 capitalize">{p.category}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-600 text-xs">{p.brand}</span>
                  </td>
                  <td className="px-4 py-3">
                    {editId === p.id ? (
                      <input
                        type="number"
                        value={editPrice}
                        onChange={(e) => setEditPrice(e.target.value)}
                        className="border-2 border-blue-400 rounded-lg px-2 py-1 text-sm font-bold w-28 focus:outline-none"
                      />
                    ) : (
                      <span className="font-bold text-gray-900 text-sm">
                        {formatPrice(p.price)}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {p.isNew ? (
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">
                        New
                      </span>
                    ) : (
                      <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded-full">
                        Active
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {editId === p.id ? (
                        <>
                          <button
                            onClick={() => saveEdit(p.id)}
                            className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-green-600 transition-colors"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditId(null)}
                            className="bg-gray-200 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-gray-300 transition-colors"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => startEdit(p)}
                            className="bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => setConfirmDelete(p.id)}
                            className="bg-red-50 text-red-600 text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-red-100 transition-colors"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-sm">No products match your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};
