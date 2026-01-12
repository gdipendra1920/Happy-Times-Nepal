import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { clearCart } from "../../redux/slices/cartSlice"; // Adjust path as needed

const OrderConfirmationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Select checkout data from Redux
  const { checkout } = useSelector((state) => state.checkout);

  // Clear cart and handle redirection logic
  useEffect(() => {
    if (checkout && checkout._id) {
      dispatch(clearCart());
      localStorage.removeItem("cart");
    } else {
      // Small delay to prevent flashing if the state is still hydrating
      const timeout = setTimeout(() => {
        if (!checkout) navigate("/my-orders");
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [checkout, dispatch, navigate]);

  // Memoize date calculations for performance
  const orderDetails = useMemo(() => {
    if (!checkout) return null;
    
    const orderDate = new Date(checkout.createdAt);
    const deliveryDate = new Date(checkout.createdAt);
    deliveryDate.setDate(deliveryDate.getDate() + 10);

    return {
      formattedOrderDate: orderDate.toLocaleDateString(undefined, { dateStyle: 'long' }),
      formattedDeliveryDate: deliveryDate.toLocaleDateString(undefined, { dateStyle: 'long' }),
      currencyFormatter: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
    };
  }, [checkout]);

  // Loading state if checkout is not yet available
  if (!checkout) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-700"></div>
        <p className="mt-4 text-gray-600">Loading your order details...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-10 bg-white min-h-screen">
      {/* Header Section */}
      <header className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
          <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-gray-600">We've received your order and are getting it ready.</p>
      </header>

      <div className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex flex-wrap justify-between items-start gap-4 mb-8 pb-8 border-b border-gray-200">
          <div>
            <h2 className="text-sm uppercase tracking-wider text-gray-500 font-bold">Order Number</h2>
            <p className="text-lg font-mono font-semibold text-gray-800">{checkout._id}</p>
          </div>
          <div className="text-left md:text-right">
            <h2 className="text-sm uppercase tracking-wider text-gray-500 font-bold">Estimated Delivery</h2>
            <p className="text-lg font-semibold text-emerald-700">{orderDetails.formattedDeliveryDate}</p>
          </div>
        </div>

        {/* Ordered Items */}
        <div className="mb-10">
          <h3 className="text-xl font-bold mb-6 text-gray-800">Summary</h3>
          <div className="space-y-4">
            {checkout.checkoutItems.map((item) => (
              <div key={item.productId} className="flex items-center bg-white p-4 rounded-xl shadow-sm">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg border border-gray-100"
                />
                <div className="flex-1 ml-4">
                  <p className="font-bold text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    {item.color} <span className="mx-1">•</span> {item.size}
                  </p>
                  <p className="text-sm font-medium mt-1">Qty: {item.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-emerald-700">
                    {orderDetails.currencyFormatter.format(item.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-gray-200">
          {/* Payment Details */}
          <div className="space-y-2">
            <h4 className="text-sm uppercase tracking-wider text-gray-500 font-bold">Payment Information</h4>
            <div className="bg-white p-4 rounded-lg">
              <p className="text-gray-700 font-medium">Method: <span className="text-gray-900">PayPal</span></p>
              <p className="flex items-center text-gray-700 font-medium mt-1">
                Status: 
                <span className={`ml-2 px-2 py-0.5 rounded text-xs uppercase font-bold ${checkout.isPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                  {checkout.isPaid ? "Paid" : "Pending"}
                </span>
              </p>
            </div>
          </div>

          {/* Delivery Details */}
          <div className="space-y-2">
            <h4 className="text-sm uppercase tracking-wider text-gray-500 font-bold">Shipping Address</h4>
            <div className="bg-white p-4 rounded-lg">
              <p className="text-gray-700">{checkout.shippingAddress.address}</p>
              <p className="text-gray-700">
                {checkout.shippingAddress.city}, {checkout.shippingAddress.country}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4">
        <Link
          to="/shop"
          className="w-full md:w-auto px-8 py-3 bg-emerald-700 text-white font-bold rounded-lg hover:bg-emerald-800 transition-colors text-center"
        >
          Continue Shopping
        </Link>
        <button
          onClick={() => window.print()}
          className="w-full md:w-auto px-8 py-3 border border-gray-300 text-gray-600 font-bold rounded-lg hover:bg-gray-50 transition-colors"
        >
          Print Receipt
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;