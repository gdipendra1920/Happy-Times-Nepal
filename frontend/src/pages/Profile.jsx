import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import MyOrderpage from "./MyOrderpage";

// Important: Ensure these actions are exported from your Redux slices
import { logout } from "../redux/slices/authSlice"; 
import { clearCart } from "../redux/slices/cartSlice";

/**
 * Profile Component
 */
const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redirect to login if user is not authenticated
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    navigate("/login");
  };

  // Safety check: If user is logging out, don't render the rest of the UI
  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">My Account</h2>
        
        <div className="flex flex-col md:flex-row md:space-x-8 space-y-6 md:space-y-0">
          
          {/* Left Section: User Info */}
          <div className="w-full md:w-1/3 lg:w-1/4">
            <div className="bg-white shadow-sm border border-gray-100 rounded-xl p-6">
              <div className="flex flex-col items-center text-center mb-6">
                {/* Avatar Placeholder */}
                <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <h1 className="text-xl font-bold text-gray-900 leading-tight">
                  {user?.name}
                </h1>
                <p className="text-sm text-gray-500 truncate w-full">
                  {user?.email}
                </p>
              </div>

              <hr className="my-6 border-gray-100" />

              <button 
                onClick={handleLogout}
                className="w-full bg-white border border-red-200 text-red-600 py-2.5 px-4 rounded-lg font-medium hover:bg-red-50 transition-colors duration-200"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Right Section: Orders */}
          <div className="w-full md:w-2/3 lg:w-3/4">
            <div className="bg-white shadow-sm border border-gray-100 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-6 pb-2 border-b">Order History</h3>
              <MyOrderpage />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;