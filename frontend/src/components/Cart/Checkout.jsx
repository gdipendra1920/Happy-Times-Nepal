import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import Esewabuttom from "./Esewabuttom";
import { createCheckout } from "../../redux/actions/checkoutActions"; 

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { cart, loading, error } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const [checkoutId, setCheckoutId] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // NEW: State to remember which payment method the user picks
  const [selectedMethod, setSelectedMethod] = useState("");

  /* ---------------- Shipping State ---------------- */
  const [shippingAddress, setShippingAddress] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: "",
  });

  useEffect(() => {
    if (!loading && (!cart || !cart.products || cart.products.length === 0)) {
      navigate("/");
    }
  }, [cart, navigate, loading]);

  const subtotal = useMemo(() => {
    return cart?.products?.reduce((sum, p) => sum + p.price * p.quantity, 0) || 0;
  }, [cart?.products]);

  const shippingCost = 0;
  const totalPrice = subtotal + shippingCost;

  /* ---------------- Handlers ---------------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateCheckout = async (e) => {
    e.preventDefault();
    if (cart && cart.products?.length > 0) {
      setIsProcessing(true);
      try {
        const res = await dispatch(
          createCheckout({
            checkoutItems: cart.products,
            shippingAddress,
            // Use the method the user actually selected
            paymentMethod: selectedMethod, 
            totalPrice: cart.totalPrice || totalPrice,
          })
        );

        if (res.payload?._id) {
          setCheckoutId(res.payload._id);
        }
      } catch (err) {
        console.error("Checkout creation failed:", err);
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const handlePaymentSuccess = async (details) => {
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/checkout/${checkoutId}/pay`,
        { paymentStatus: "paid", paymentDetails: details },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );
      if (response.status === 200) {
        await handleFinalizeCheckout(checkoutId);
      }
    } catch (err) {
      console.error("Payment update failed:", err);
      alert("Payment verified but failed to update server.");
    }
  };

  const handleFinalizeCheckout = async (id) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/checkout/${id}/finalize`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );
      if (response.status === 200) {
        navigate("/order-confirmation");
      }
    } catch (err) {
      console.error("Finalizing checkout failed:", err);
    }
  };

  if (loading && !cart?.products) return <div className="text-center py-20">Loading cart...</div>;
  if (error) return <div className="text-center py-20 text-red-500">Error: {error}</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-10 px-6">
      {/* LEFT: Shipping Form */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-semibold uppercase mb-6 tracking-tight">Checkout</h2>

        <form onSubmit={handleCreateCheckout} className="space-y-6">
          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-medium mb-3">Contact Details</h3>
            <label className="block text-sm text-gray-600 mb-1">Email Address</label>
            <input
              type="email"
              value={user?.email || ""}
              disabled
              className="w-full p-2 border rounded bg-gray-50 text-gray-500 cursor-not-allowed"
            />
          </div>

          {/* Delivery Address */}
          <div>
            <h3 className="text-lg font-medium mb-3">Delivery Address</h3>
            <div className="grid grid-cols-2 gap-4">
              <input name="firstName" placeholder="First Name" value={shippingAddress.firstName} onChange={handleChange} className="p-2 border rounded focus:ring-2 focus:ring-black outline-none" required />
              <input name="lastName" placeholder="Last Name" value={shippingAddress.lastName} onChange={handleChange} className="p-2 border rounded focus:ring-2 focus:ring-black outline-none" required />
            </div>
            <input name="address" placeholder="Full Address" value={shippingAddress.address} onChange={handleChange} className="w-full p-2 border rounded mt-4 focus:ring-2 focus:ring-black outline-none" required />
            <div className="grid grid-cols-2 gap-4 mt-4">
              <input name="city" placeholder="City" value={shippingAddress.city} onChange={handleChange} className="p-2 border rounded focus:ring-2 focus:ring-black outline-none" required />
              <input name="postalCode" placeholder="Postal Code" value={shippingAddress.postalCode} onChange={handleChange} className="p-2 border rounded focus:ring-2 focus:ring-black outline-none" required />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <input name="country" placeholder="Country" value={shippingAddress.country} onChange={handleChange} className="p-2 border rounded focus:ring-2 focus:ring-black outline-none" required />
              <input name="phone" type="tel" placeholder="Phone Number" value={shippingAddress.phone} onChange={handleChange} className="p-2 border rounded focus:ring-2 focus:ring-black outline-none" required />
            </div>
          </div>

          {/* NEW: PAYMENT METHOD SELECTION */}
          <div className="pt-4 border-t">
            <h3 className="text-lg font-medium mb-3">Payment Method</h3>
            <div className="space-y-3">
              <label className={`flex items-center p-3 border rounded cursor-pointer transition ${selectedMethod === 'Esewa' ? 'border-green-500 bg-green-50' : 'hover:bg-gray-50'}`}>
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="Esewa" 
                  onChange={(e) => setSelectedMethod(e.target.value)} 
                  className="w-4 h-4 text-green-600 focus:ring-green-500" 
                  required 
                />
                <span className="ml-3 font-medium text-gray-700">eSewa (Digital Wallet)</span>
              </label>

              {/* Placeholder for future methods */}
              <label className="flex items-center p-3 border rounded opacity-50 cursor-not-allowed bg-gray-50">
                <input type="radio" disabled className="w-4 h-4" />
                <span className="ml-3 font-medium text-gray-400">Khalti (Coming Soon)</span>
              </label>
            </div>
          </div>

          {!checkoutId ? (
            <button
              type="submit"
              disabled={isProcessing || !selectedMethod}
              className="w-full bg-black text-white py-3 rounded font-medium hover:bg-gray-800 transition disabled:bg-gray-400"
            >
              {isProcessing ? "Processing..." : "Continue to Payment"}
            </button>
          ) : (
            <div className="p-4 bg-green-50 border border-green-200 rounded">
              <h3 className="text-lg font-medium mb-3 text-green-800">Complete Payment</h3>
              <p className="text-sm text-green-700 mb-4">Everything is ready! Click below to pay via eSewa.</p>
              
              {/* Core concept: Display the button for the chosen method */}
              {selectedMethod === "Esewa" && (
                <Esewabuttom
                  amount={totalPrice}
                  onSuccess={handlePaymentSuccess}
                  onError={() => alert("Payment failed")}
                />
              )}
            </div>
          )}
        </form>
      </div>

      {/* RIGHT: Summary */}
      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 h-fit sticky top-6">
        <h3 className="text-lg font-medium mb-4">Order Summary</h3>
        <div className="divide-y divide-gray-200 max-h-[400px] overflow-y-auto pr-2">
          {cart.products.map((product, index) => (
            <div key={index} className="flex gap-4 py-4">
              <img src={product.image || 'https://via.placeholder.com/80'} alt={product.name} className="w-16 h-16 rounded object-cover border" />
              <div className="flex-1">
                <p className="font-medium text-sm">{product.name}</p>
                <p className="text-xs text-gray-500">{product.size} | {product.color}</p>
                <p className="text-xs text-gray-600">Qty: {product.quantity}</p>
              </div>
              <p className="font-medium text-sm">${(product.price * product.quantity).toLocaleString()}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-2 border-t pt-4">
          <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>${subtotal.toLocaleString()}</span></div>
          <div className="flex justify-between text-gray-600"><span>Shipping</span><span className="text-green-600 font-medium">Free</span></div>
          <div className="flex justify-between font-bold text-xl pt-2 border-t mt-2"><span>Total</span><span>${totalPrice.toLocaleString()}</span></div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;