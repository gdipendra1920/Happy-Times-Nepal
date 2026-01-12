import React, { useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrderDetails } from "../../src/redux/slices/orderSlice"; // Adjust path

const OrderDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { orderDetails, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    if (id) dispatch(fetchOrderDetails(id));
  }, [dispatch, id]);

  // Calculate Subtotal safely
  const subtotal = useMemo(() => {
    return orderDetails?.orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0) || 0;
  }, [orderDetails]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-10 text-center">
        <div className="bg-red-50 p-8 rounded-2xl">
          <h2 className="text-red-800 font-bold text-xl">Something went wrong</h2>
          <p className="text-red-600 mt-2">{error}</p>
          <Link to="/my-orders" className="mt-4 inline-block text-blue-600 font-medium hover:underline">
            Go back to my orders
          </Link>
        </div>
      </div>
    );
  }

  if (!orderDetails) return null;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-10 bg-gray-50/30 min-h-screen">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <Link to="/my-orders" className="group flex items-center text-gray-500 hover:text-blue-600 transition-colors">
          <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span>
          Back to My Orders
        </Link>
      </nav>

      {/* Header & Status Tracker */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-8">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Order Details</h1>
            <p className="text-gray-500 mt-1">Order ID: <span className="font-mono text-gray-700">{orderDetails._id}</span></p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-sm text-gray-400 uppercase tracking-wider font-bold">Placed On</p>
            <p className="text-lg font-semibold text-gray-800">
              {new Date(orderDetails.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}
            </p>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="relative flex justify-between items-center max-w-3xl mx-auto px-4 py-8">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0"></div>
          <div 
            className="absolute top-1/2 left-0 h-1 bg-blue-500 -translate-y-1/2 transition-all duration-1000 z-0" 
            style={{ width: orderDetails.isDelivered ? '100%' : orderDetails.isPaid ? '50%' : '10%' }}
          ></div>
          
          <StatusStep label="Confirmed" active={true} />
          <StatusStep label="Paid" active={orderDetails.isPaid} />
          <StatusStep label="Delivered" active={orderDetails.isDelivered} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Items & Shipping */}
        <div className="lg:col-span-2 space-y-6">
          {/* Item List */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50">
              <h3 className="text-lg font-bold">Items in this order</h3>
            </div>
            <div className="divide-y divide-gray-50">
              {orderDetails.orderItems.map((item) => (
                <div key={item.productId} className="p-6 flex items-center gap-6 hover:bg-gray-50/50 transition-colors">
                  <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl border border-gray-100" />
                  <div className="flex-1">
                    <Link to={`/product/${item.productId}`} className="font-bold text-gray-900 hover:text-blue-600 transition-colors">
                      {item.name}
                    </Link>
                    <p className="text-sm text-gray-500 mt-1">{item.color} <span className="mx-1">•</span> {item.size}</p>
                    <p className="text-sm font-medium mt-2 text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                    <p className="text-xs text-gray-400">${item.price.toFixed(2)} each</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Logistics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InfoCard title="Payment Information" method={orderDetails.paymentMethod} status={orderDetails.isPaid ? "Paid" : "Unpaid"} isSuccess={orderDetails.isPaid} />
            <InfoCard title="Shipping Address" 
              address={`${orderDetails.shippingAddress.address}, ${orderDetails.shippingAddress.city}, ${orderDetails.shippingAddress.country}`} 
              status={orderDetails.isDelivered ? "Delivered" : "In Transit"} 
              isSuccess={orderDetails.isDelivered} 
            />
          </div>
        </div>

        {/* Right: Summary Card */}
        <aside className="lg:col-start-3 lg:row-start-1">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-6">
            <h3 className="text-lg font-bold mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{orderDetails.shippingPrice === 0 ? "Free" : `$${orderDetails.shippingPrice.toFixed(2)}`}</span>
              </div>
            </div>
            <div className="border-t border-gray-100 pt-6">
              <div className="flex justify-between items-end">
                <span className="font-bold text-gray-900 text-lg">Order Total</span>
                <span className="text-2xl font-black text-blue-600">${orderDetails.totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <button 
              onClick={() => window.print()} 
              className="w-full mt-8 py-3 rounded-xl border border-gray-200 font-bold text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Print Invoice
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

/* Helper Components for cleaner code */
const StatusStep = ({ label, active }) => (
  <div className="relative z-10 flex flex-col items-center">
    <div className={`w-4 h-4 rounded-full ${active ? 'bg-blue-600 ring-4 ring-blue-100' : 'bg-gray-200'} transition-colors duration-500`}></div>
    <span className={`mt-2 text-xs font-bold ${active ? 'text-blue-600' : 'text-gray-400'}`}>{label}</span>
  </div>
);

const InfoCard = ({ title, method, address, status, isSuccess }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
    <h4 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-4">{title}</h4>
    {method && <p className="font-bold text-gray-800 mb-1">{method}</p>}
    {address && <p className="text-gray-600 text-sm leading-relaxed mb-3">{address}</p>}
    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${isSuccess ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
      {status}
    </span>
  </div>
);

export default OrderDetailsPage;