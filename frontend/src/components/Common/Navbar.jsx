import React, { useState, useMemo } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineShoppingBag,
  HiBars3BottomRight,
} from "react-icons/hi2";
import { IoMdClose } from "react-icons/io";
import { useSelector, useDispatch } from "react-redux";

// Actions
import { logout } from "../../redux/slices/authSlice";
import { clearCart } from "../../redux/slices/cartSlice";

import SearchBar from "./SearchBar";
import CardDrawer from "../Layout/CardDrawer";

const menuItems = [
  { label: "Plush Toys", slug: "plush-toys" },
  { label: "Teddy", slug: "teddy" },
  { label: "Baby Toys", slug: "baby-toys" },
  { label: "Gift Items", slug: "gift-items" },
];

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux state - Combined these into one clean line
  const { user } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);

  // Calculates total items in cart (e.g., 2 Teddies + 1 Doll = 3 items)
  const cartItemCount = useMemo(() => {
    return cart?.products?.reduce(
      (total, product) => total + (product.quantity || 0),
      0 
    ) || 0;
  }, [cart?.products]);

  // Logout Function
  const handleLogout = () => {
    // This wipes the user data and the cart data for security
    dispatch(logout());
    dispatch(clearCart());
    setNavDrawerOpen(false); 
    navigate("/login");
  };

  return (
    <>
      <nav className="container mx-auto flex items-center justify-between py-4 px-6 border-b border-gray-100 sticky top-0 bg-white z-50">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tighter">
          HAPPY <span className="text-green-600">TIMES</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {menuItems.map((item) => (
            <NavLink
              key={item.slug}
              to={`/collections/${item.slug}`}
              className={({ isActive }) =>
                `text-sm font-semibold uppercase transition-all ${
                  isActive
                    ? "text-black border-b-2 border-black"
                    : "text-gray-500 hover:text-black"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Right Icons */}
        <div className="flex items-center space-x-5">
          {/* Admin Badge - only shows for store managers */}
          {user && user.role === "admin" && (
            <Link
              to="/admin"
              className="hidden sm:block bg-black px-3 py-1 rounded-full text-white text-[10px] font-bold hover:bg-gray-800 transition"
            >
              ADMIN PANEL
            </Link>
          )}

          {/* User Account Section */}
          {user ? (
            <div className="flex items-center space-x-3 border-r pr-4">
              <Link to="/profile" className="flex items-center group" title="My Profile">
                <HiOutlineUser className="h-6 w-6 text-gray-700 group-hover:text-black transition-colors" />
                <span className="hidden lg:block ml-1 text-xs font-semibold text-gray-600 group-hover:text-black">
                  Hi, {user.name?.split(" ")[0]}
                </span>
              </Link>
              
              <button
                onClick={handleLogout}
                className="text-[10px] font-bold text-red-500 hover:underline"
              >
                LOGOUT
              </button>
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-1 group">
              <HiOutlineUser className="h-6 w-6 text-gray-700 group-hover:text-black" />
              <span className="hidden lg:block text-xs font-bold text-gray-500">LOGIN</span>
            </Link>
          )}

          {/* Cart Icon with Red Badge */}
          <button 
            onClick={() => setDrawerOpen(true)} 
            className="relative group p-1"
          >
            <HiOutlineShoppingBag className="h-6 w-6 text-gray-700 group-hover:text-black transition-colors" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white animate-bounce">
                {cartItemCount}
              </span>
            )}
          </button>

          <div className="hidden sm:block">
            <SearchBar />
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setNavDrawerOpen(true)} 
            className="md:hidden p-1"
          >
            <HiBars3BottomRight className="h-7 w-7" />
          </button>
        </div>
      </nav>

      {/* Cart Drawer Component */}
      <CardDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Mobile Sidebar Overlay */}
      {navDrawerOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-[55]" 
          onClick={() => setNavDrawerOpen(false)}
        />
      )}

      {/* Mobile Menu Sidebar */}
      <div
        className={`fixed top-0 left-0 w-3/4 h-full bg-white z-[60] shadow-2xl transform transition-transform duration-300 ease-in-out ${
          navDrawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-5 border-b bg-gray-50">
          <span className="font-bold tracking-tighter">HAPPY TIMES</span>
          <button onClick={() => setNavDrawerOpen(false)}>
            <IoMdClose className="h-6 w-6" />
          </button>
        </div>

        <nav className="p-6 space-y-6">
          {menuItems.map((item) => (
            <NavLink
              key={item.slug}
              to={`/collections/${item.slug}`}
              onClick={() => setNavDrawerOpen(false)}
              className={({ isActive }) =>
                `block text-xl font-medium ${
                  isActive ? "text-green-600" : "text-gray-600"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="pt-6 border-t space-y-4">
            {user ? (
              <>
                <Link to="/profile" onClick={() => setNavDrawerOpen(false)} className="block text-xl font-medium text-gray-800">My Profile</Link>
                <button onClick={handleLogout} className="block w-full text-left text-xl font-medium text-red-600">Logout</button>
              </>
            ) : (
              <Link to="/login" onClick={() => setNavDrawerOpen(false)} className="block text-xl font-medium text-gray-800">Login / Register</Link>
            )}
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;