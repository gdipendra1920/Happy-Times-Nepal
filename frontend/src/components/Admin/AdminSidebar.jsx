import React, { useState } from "react";
import { NavLink, useNavigate , Link} from "react-router-dom";
import {
  FaUser,
  FaBoxOpen,
  FaClipboardList,
  FaStore,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaChartPie, // Added a dashboard icon
} from "react-icons/fa";
import { useDispatch } from "react-redux";

// Fixed: Added imports for your logout and clearCart actions
import { logout } from "../../redux/slices/authSlice";
import { clearCart } from "../../redux/slices/cartSlice";

/* ---------------- Sidebar Links ---------------- */
const links = [
  { to: "/admin", label: "Dashboard", icon: FaChartPie }, // Added Dashboard to the list
  { to: "/admin/users", label: "Users", icon: FaUser },
  { to: "/admin/products", label: "Products", icon: FaBoxOpen },
  { to: "/admin/orders", label: "Orders", icon: FaClipboardList },
];

const AdminSidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    // These now work because we imported them above!
    dispatch(logout());
    dispatch(clearCart());
    
    // On logout, we go back to the login page for safety
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Toggle Button - Hidden on Desktop */}
      <button
        className="lg:hidden fixed top-4 right-4 z-50 bg-gray-900 text-white p-3 rounded-full shadow-lg"
        onClick={() => setOpen(!open)}
      >
        {open ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-gray-950 text-white transform transition-transform duration-300 z-40 border-r border-gray-800
        ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="p-6 flex flex-col h-full">
          {/* Brand Logo */}
          <NavLink
            to="/admin"
            className="text-xl font-black mb-10 text-white flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <div className="bg-white text-black px-2 py-1 rounded">HT</div>
            <span>HAPPY TIMES</span>
          </NavLink>

          <h2 className="text-gray-500 mb-4 uppercase text-[10px] font-bold tracking-[2px]">
            Management
          </h2>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1 flex-grow">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/admin"} // Ensures Dashboard isn't active for every sub-page
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 py-3 px-4 rounded-lg font-medium transition-all
                  ${
                    isActive
                      ? "bg-white text-black shadow-lg"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <Icon className="text-lg" />
                <span>{label}</span>
              </NavLink>
            ))}

            {/* Separate Shop Link */}
            <Link
              to="/"
              className="mt-4 flex items-center gap-3 py-3 px-4 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-all border border-dashed border-gray-700"
            >
              <FaStore />
              <span>Back to Shop</span>
            </Link>
          </nav>

          {/* Bottom Logout Section */}
          <div className="mt-auto pt-6 border-t border-gray-800">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 py-3 px-4 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all font-semibold"
            >
              <FaSignOutAlt />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay - Closes sidebar when clicking outside */}
      {open && (
        <div 
          className="fixed inset-0 bg-black/50 lg:hidden z-30" 
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
};

export default AdminSidebar;