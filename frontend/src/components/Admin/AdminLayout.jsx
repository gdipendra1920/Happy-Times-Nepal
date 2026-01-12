import { useEffect, useState, useCallback } from "react";
import { FaBars } from "react-icons/fa";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  /* ---------------- Toggle Sidebar ---------------- */
  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen((prev) => !prev);
  }, []);

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  /* ---------------- Lock Body Scroll (Mobile) ---------------- */
  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  /* ---------------- Close on ESC Key ---------------- */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeSidebar();
    };

    if (isSidebarOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSidebarOpen, closeSidebar]);

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* ================= MOBILE HEADER ================= */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center gap-4 bg-gray-900 text-white p-4 md:hidden">
        <button
          onClick={toggleSidebar}
          aria-label="Open sidebar"
          className="focus:outline-none focus:ring-2 focus:ring-white rounded"
        >
          <FaBars size={22} />
        </button>
        <h1 className="text-lg font-semibold tracking-wide">
          Admin Dashboard
        </h1>
      </header>

      {/* ================= OVERLAY ================= */}
      {isSidebarOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          aria-hidden="true"
        />
      )}

      {/* ================= SIDEBAR ================= */}
      <aside
        className={`
          fixed md:static top-0 left-0 z-40 h-full w-64
          bg-gray-900 text-white
          transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
        role="navigation"
        aria-label="Admin Sidebar"
      >
        <AdminSidebar />
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main
        className="
          flex-1 overflow-y-auto
          p-6 md:p-8
          mt-16 md:mt-0
        "
      >
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
