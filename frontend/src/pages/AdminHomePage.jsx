import React, { useEffect } from "react"; // Added useEffect import
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux"; // Added Redux imports
// Import your actual actions here
import { fetchAdminProducts } from "../redux/slices/adminProductSlice";
import { fetchAllOrders } from "../redux/slices/adminOrderSlice";

const AdminHomePage = () => {
  const dispatch = useDispatch();

  // Selecting products state
  const {
    products = [], // Default to empty array to prevent map errors
    loading: productsLoading,
    error: productsError,
  } = useSelector((state) => state.adminProducts || {});

  // Selecting orders state
  const {
    orders = [],
    totalOrders,
    totalSales,
    loading: ordersLoading,
    error: ordersError,
  } = useSelector((state) => state.adminOrders || {});

  // Fixed: Corrected the useEffect syntax and added dependency array
  useEffect(() => {
    dispatch(fetchAdminProducts());
    dispatch(fetchAllOrders());
  }, [dispatch]);

  // Handle Loading and Error states
  if (productsLoading || ordersLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl font-semibold animate-pulse">Loading Dashboard...</p>
      </div>
    );
  }

  if (productsError || ordersError) {
    return (
      <div className="p-6">
        <p className="text-red-500">Error: {productsError || ordersError}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {/* Revenue Card */}
        <div className="p-4 shadow-md rounded-lg bg-green-50 border border-green-100">
          <h2 className="text-lg font-semibold text-green-800">Total Revenue</h2>
          <p className="text-3xl font-bold text-green-900">
            ${totalSales?.toLocaleString() || 0}
          </p>
        </div>

        {/* Products Card */}
        <div className="p-4 shadow-md rounded-lg bg-blue-50 border border-blue-100">
          <h2 className="text-lg font-semibold text-blue-800">Products</h2>
          <p className="text-3xl font-bold text-blue-900">{products.length}</p>
          <Link to="/admin/products" className="text-blue-600 hover:underline text-sm font-medium">
            Manage Inventory →
          </Link>
        </div>

        {/* Orders Card */}
        <div className="p-4 shadow-md rounded-lg bg-purple-50 border border-purple-100">
          <h2 className="text-lg font-semibold text-purple-800">Total Orders</h2>
          <p className="text-3xl font-bold text-purple-900">{totalOrders || orders.length}</p>
          <Link to="/admin/orders" className="text-purple-600 hover:underline text-sm font-medium">
            Manage Orders →
          </Link>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b">
          <h2 className="text-xl font-bold">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-gray-500">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700 font-bold">
              <tr>
                <th className="py-4 px-6">Order ID</th>
                <th className="py-4 px-6">User</th>
                <th className="py-4 px-6">Total Price</th>
                <th className="py-4 px-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.length > 0 ? (
                // Only showing the 5 most recent orders for the dashboard
                orders.slice(0, 5).map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 font-mono text-xs">{order._id}</td>
                    <td className="py-4 px-6 text-gray-900 font-medium">
                      {order.user?.name || "Guest"}
                    </td>
                    <td className="py-4 px-6 text-gray-900">
                      ${order.totalPrice?.toLocaleString()}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-10 text-center text-gray-400">
                    No recent orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 text-right">
        <Link to="/admin/orders" className="text-blue-500 hover:underline font-bold text-sm">
          View All Transactions
        </Link>
      </div>
    </div>
  );
};

export default AdminHomePage;