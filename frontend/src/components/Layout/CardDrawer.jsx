import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart } from "../../redux/slices/cartSlice";
import CartContents from "../Cart/CartContents";
import { IoMdClose } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner"; // Using your existing toast library

const CartDrawer = ({ open, onClose, guestId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cart, loading } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (open) {
      dispatch(fetchCart({ userId: user?._id, guestId }));
    }
  }, [dispatch, user, guestId, open]);

  const handleCheckout = () => {
    if (user) {
      onClose();
      navigate("/checkout");
    } else {
      // ✅ Visual feedback when clicking while logged out
      toast.error("Please login or register first to checkout", {
        duration: 2000,
      });
      onClose();
      navigate("/login");
    }
  };

  return (
    <>
      {/* 1. Dark Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      ></div>

      {/* 2. The Sliding Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-semibold text-gray-800">Your Gift's</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition">
            <IoMdClose className="h-6 w-6" />
          </button>
        </div>

        {/* Cart Body */}
        <div className="flex-grow overflow-y-auto p-4">
          {loading ? (
            <p className="text-center mt-10 text-gray-500">Loading your cart...</p>
          ) : cart && cart.products && cart.products.length > 0 ? (
            <CartContents cart={cart} userId={user?._id} guestId={guestId} />
          ) : (
            <div className="text-center mt-20">
              <p className="text-gray-500">Your cart is empty.</p>
              <button onClick={onClose} className="mt-4 text-black font-semibold underline underline-offset-4">
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {/* 3. Footer Section (Only shows if items exist) */}
        {cart && cart.products && cart.products.length > 0 && (
          <div className="p-4 border-t bg-gray-50">
            
            {/* ✅ "Login Required" Message displayed inside the drawer */}
            {!user && (
              <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-xs text-yellow-800 text-center font-medium">
                  Please **login or register** first to proceed with your order.
                </p>
              </div>
            )}

            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600 font-medium">Subtotal</span>
              <span className="text-xl font-bold text-gray-900">₹{cart.totalPrice?.toLocaleString()}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-black text-white py-4 rounded-full font-bold uppercase tracking-widest hover:bg-gray-800 transition-all active:scale-[0.98] mb-3"
            >
              {user ? "Checkout" : "Login to Checkout"}
            </button>
            
            <p className="text-[10px] text-gray-400 text-center italic leading-tight">
              *All conditions are applied. Shipping, gift wrapping, and taxes are calculated during the final checkout step.
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;