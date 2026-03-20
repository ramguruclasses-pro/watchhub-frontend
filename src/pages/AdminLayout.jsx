import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const menu = [
  { name: "Dashboard",    path: "/admin",              icon: "▣" },
  { name: "Products",     path: "/admin/products",     icon: "🛍️" },
  { name: "Add Product",  path: "/admin/add-product",  icon: "＋" },
  { name: "Categories",   path: "/admin/categories",   icon: "🗂️" },
  { name: "Add Category", path: "/admin/add-category", icon: "＋" },
  { name: "Orders",       path: "/admin/orders",       icon: "📦" },
];

const siteLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
];

export default function AdminLayout() {
  const location = useLocation();
  const navigate  = useNavigate();
  const { user, logout } = useAuth();

  const isActive = (path) =>
    path === "/admin"
      ? location.pathname === "/admin"
      : location.pathname.startsWith(path);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0c12]">

      {/* ── SIDEBAR ── */}
      <aside className="hidden md:flex w-60 flex-shrink-0 flex-col h-screen bg-[#0f1117] border-r border-white/[0.06] overflow-y-auto z-20">

        {/* Logo */}
        <div className="px-6 py-5 border-b border-white/[0.06]">
          <p className="text-xs font-semibold text-amber-400 tracking-widest uppercase mb-0.5">Admin Panel</p>
          <h2 className="text-lg font-bold text-white leading-tight">WatchHub</h2>
        </div>

        {/* Website Links — same tab */}
        <div className="px-3 pt-4 pb-2">
          <p className="text-xs font-semibold text-gray-700 uppercase tracking-widest px-2 mb-2">Website</p>
          <div className="space-y-1">
            {siteLinks.map(({ name, path }) => (
              <Link
                key={path}
                to={path}
                className="flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium text-gray-600 hover:text-gray-200 hover:bg-white/[0.04] transition-all duration-150"
              >
                <span className="text-sm">🌐</span>
                {name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mx-4 border-t border-white/[0.05]"/>

        {/* Admin Nav */}
        <nav className="flex-1 px-3 py-3 space-y-1">
          <p className="text-xs font-semibold text-gray-700 uppercase tracking-widest px-2 mb-2">Admin</p>
          {menu.map(({ name, path, icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
                ${isActive(path)
                  ? "bg-amber-400/10 text-amber-400 border border-amber-400/20"
                  : "text-gray-500 hover:text-gray-200 hover:bg-white/[0.04]"
                }`}
            >
              <span className="text-base leading-none">{icon}</span>
              {name}
            </Link>
          ))}
        </nav>

        {/* User Info */}
        <div className="px-4 py-4 border-t border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-xs font-bold text-amber-400">
              {user?.name?.charAt(0).toUpperCase() || "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-300 truncate">{user?.name || "Admin"}</p>
              <p className="text-xs text-gray-600 truncate">{user?.email || ""}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ── MAIN AREA ── */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto">

        {/* HEADER */}
        <header className="sticky top-0 z-10 bg-[#0f1117]/80 backdrop-blur-md border-b border-white/[0.06] px-6 py-3.5 flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-600 uppercase tracking-wider font-semibold">
              {menu.find(m => isActive(m.path))?.name || "Admin"}
            </p>
          </div>
          <div className="flex items-center gap-3">

            {/* Quick links — same tab */}
            <div className="hidden sm:flex items-center gap-1">
              {siteLinks.map(({ name, path }) => (
                <Link
                  key={path}
                  to={path}
                  className="text-xs text-gray-500 hover:text-amber-400 px-3 py-1.5 rounded-lg hover:bg-amber-400/[0.06] transition-all duration-150"
                >
                  {name}
                </Link>
              ))}
              <div className="w-px h-4 bg-white/10 mx-1"/>
            </div>

            {/* Online badge */}
            <div className="hidden sm:flex items-center gap-2 bg-white/[0.04] border border-white/[0.07] rounded-xl px-3 py-1.5">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
              <span className="text-xs text-gray-400 font-medium">{user?.name || "Admin"}</span>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-white bg-red-500/10 hover:bg-red-500 border border-red-500/20 hover:border-red-500 px-3 py-2 rounded-xl transition-all duration-200"
            >
              <span>⏻</span> Logout
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1">
          <Outlet />
        </main>

      </div>
    </div>
  );
}