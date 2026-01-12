import React from "react";
import { RiDeleteBin3Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import {
  updateCartItemQuantity,
  removeFromCart,
} from "../../redux/slices/cartSlice";

const CartContents = ({ cart = { products: [] }, userId, guestId }) => {
  const dispatch = useDispatch();

  // ✅ Manual update logic: Ensures proper payload delivery
  const handleQuantityChange = (product, delta) => {
    const newQuantity = product.quantity + delta;
    if (newQuantity < 1) return;

    dispatch(
      updateCartItemQuantity({
        productId: product.productId,
        quantity: newQuantity,
        size: product.size,
        color: product.color,
        userId: userId || undefined, // Fallback to undefined if null
        guestId: guestId || localStorage.getItem("guestId"), // Ensure guestId exists
      })
    );
  };

  // ✅ Delete logic: Added persistence check
  const handleRemove = (product) => {
    if (window.confirm("Remove this item?")) { // Minor UX upgrade
      dispatch(
        removeFromCart({
          productId: product.productId,
          size: product.size,
          color: product.color,
          userId: userId || undefined,
          guestId: guestId || localStorage.getItem("guestId"),
        })
      );
    }
  };

  if (!cart.products || cart.products.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {cart.products.map((product) => (
        <div
          // ✅ Better key to prevent React render bugs with multiple variations
          key={`${product.productId}-${product.size}-${product.color}`}
          className="flex items-start justify-between py-4 border-b last:border-0"
        >
          <div className="flex gap-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-24 object-cover rounded shadow-sm"
            />

            <div>
              <h3 className="font-semibold text-gray-800">{product.name}</h3>
              <p className="text-xs text-gray-500 uppercase">
                Size: {product.size} | Color: {product.color}
              </p>

              <div className="flex items-center mt-3 border border-gray-200 rounded-md w-max bg-gray-50">
                <button
                  onClick={() => handleQuantityChange(product, -1)}
                  className="px-3 py-1 hover:bg-gray-200 transition-colors border-r"
                >
                  −
                </button>
                <span className="px-4 font-medium text-sm">{product.quantity}</span>
                <button
                  onClick={() => handleQuantityChange(product, 1)}
                  className="px-3 py-1 hover:bg-gray-200 transition-colors border-l"
                >
                  +
                </button>
              </div>

              <p className="mt-2 font-bold text-gray-900">
                ₹{product.price.toLocaleString()}
              </p>
            </div>
          </div>

          <button 
            onClick={() => handleRemove(product)}
            className="p-2 hover:bg-red-50 rounded-full transition-colors group"
          >
            <RiDeleteBin3Line className="h-5 w-5 text-red-500 group-hover:text-red-700" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default CartContents;