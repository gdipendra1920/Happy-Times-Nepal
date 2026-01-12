import React, { useEffect } from "react"; // Added missing useEffect import
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux"; // Added missing Redux imports
// Import your actions here
 import { fetchAllOrders, updateOrderStatus } from "../../redux/slices/adminOrderSlice";

const OrderManagement = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux state
  const { user } = useSelector((state) => state.auth);
  // Defaulting orders to an empty array [] prevents the ".map" error if data is missing
  const { orders = [], loading, error } = useSelector((state) => state.adminOrders || {});

  useEffect(() => {
    // Security Check
    if (!user || user.role !== "admin") {
      navigate("/");
    } else {
      dispatch(fetchAllOrders());
    }
  }, [user, navigate, dispatch]);

  const handleStatusChange = (orderId, status) => {
    dispatch(updateOrderStatus({ id: orderId, status }));
  };

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <p className="text-lg font-semibold animate-pulse">Loading orders...</p>
    </div>
  );

  if (error) return (
    <div className="max-w-7xl mx-auto p-6">
      <p className="bg-red-50 text-red-500 p-4 rounded-lg border border-red-100">Error: {error}</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Order Management</h2>
        <span className="bg-gray-100 text-gray-600 px-4 py-1 rounded-full text-sm font-medium">
          Total Orders: {orders.length}
        </span>
      </div>

      <div className="bg-white overflow-hidden shadow-sm border border-gray-200 sm:rounded-xl">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase">Order ID</th>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase">Customer</th>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase">Total</th>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase">Status</th>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 font-mono text-xs text-blue-600">
                      #{order._id.slice(-8)} {/* Shows only last 8 characters for cleaner look */}
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-medium text-gray-900">{order.user?.name || "Guest"}</div>
                      <div className="text-xs text-gray-400">{order.user?.email}</div>
                    </td>
                    <td className="py-4 px-6 font-semibold text-gray-900">
                      ${order.totalPrice?.toLocaleString()}
                    </td>
                    <td className="py-4 px-6">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className={`text-sm rounded-lg block p-2 border outline-none font-medium ${
                          order.status === "Delivered" ? "bg-green-50 border-green-200 text-green-700" :
                          order.status === "Processing" ? "bg-blue-50 border-blue-200 text-blue-700" :
                          order.status === "Cancelled" ? "bg-red-50 border-red-200 text-red-700" :
                          "bg-yellow-50 border-yellow-200 text-yellow-700"
                        }`}
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="py-4 px-6 text-right">
                      {order.status !== "Delivered" && (
                        <button
                          onClick={() => handleStatusChange(order._id, "Delivered")}
                          className="bg-black text-white text-xs px-4 py-2 rounded-lg hover:bg-gray-800 transition shadow-sm font-bold"
                        >
                          Quick Deliver
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-gray-400 font-medium">
                    No orders have been placed yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrderManagement;