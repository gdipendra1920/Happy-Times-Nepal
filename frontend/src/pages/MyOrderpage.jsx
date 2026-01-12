import React, { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserOrders } from "../redux/slices/orderSlice"; // Ensure path is correct

const MyOrderpage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { orders, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchUserOrders());
  }, [dispatch]);

  const handleRowClick = (orderId) => {
    navigate(`/order/${orderId}`);
  };

  // Error State
  if (error) {
    return (
      <div className="max-w-7xl mx-auto p-10 text-center">
        <div className="bg-red-50 p-6 rounded-xl inline-block">
          <p className="text-red-600 font-medium">Error loading orders: {error}</p>
          <button 
            onClick={() => dispatch(fetchUserOrders())}
            className="mt-4 text-sm font-bold underline text-red-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-10">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">My Orders</h2>
          <p className="text-gray-500 text-sm mt-1">Manage and track your recent purchases.</p>
        </div>
      </header>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-gray-100 animate-pulse rounded-lg" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        /* Empty State */
        <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <p className="text-gray-500 mb-4">You haven't placed any orders yet.</p>
          <Link to="/" className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-emerald-700 transition">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="bg-white shadow-sm border border-gray-100 rounded-xl overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr className="text-xs uppercase text-gray-500 font-bold tracking-wider">
                  <th className="py-4 px-6">Product</th>
                  <th className="py-4 px-6">Order ID</th>
                  <th className="py-4 px-6">Date</th>
                  <th className="py-4 px-6">Items</th>
                  <th className="py-4 px-6">Total</th>
                  <th className="py-4 px-6 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map((order) => (
                  <tr
                    key={order._id}
                    onClick={() => handleRowClick(order._id)}
                    className="hover:bg-emerald-50/30 cursor-pointer transition-colors"
                  >
                    <td className="py-4 px-6">
                      <img
                        src={order.orderItems[0]?.image}
                        alt="Order Thumbnail"
                        className="w-12 h-12 object-cover rounded-md border border-gray-100"
                      />
                    </td>
                    <td className="py-4 px-6 font-mono text-sm text-gray-600">
                      #{order._id.slice(-8).toUpperCase()}
                    </td>
                    <td className="py-4 px-6 text-sm">
                      <div className="text-gray-900 font-medium">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                      <div className="text-gray-400 text-xs">
                        {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">
                      {order.orderItems.length} {order.orderItems.length === 1 ? 'item' : 'items'}
                    </td>
                    <td className="py-4 px-6 font-bold text-gray-900">
                      ${order.totalPrice.toFixed(2)}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        order.isPaid ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                      }`}>
                        {order.isPaid ? "Paid" : "Pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View (shown only on small screens) */}
          <div className="md:hidden divide-y divide-gray-100">
            {orders.map((order) => (
              <div 
                key={order._id} 
                onClick={() => handleRowClick(order._id)}
                className="p-4 active:bg-gray-50"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={order.orderItems[0]?.image}
                      alt=""
                      className="w-10 h-10 object-cover rounded"
                    />
                    <div>
                      <p className="font-bold text-gray-900">Order #{order._id.slice(-6)}</p>
                      <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                    order.isPaid ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                  }`}>
                    {order.isPaid ? "Paid" : "Pending"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">{order.orderItems.length} items</span>
                  <span className="font-bold text-emerald-700">${order.totalPrice.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrderpage;