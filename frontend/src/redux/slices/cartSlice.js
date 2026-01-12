import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

/* ================= LOCAL STORAGE HELPERS ================= */
const loadCartFromStorage = () => {
  try {
    const storedCart = localStorage.getItem("cart");
    // Ensure we always return an object with a 'products' array
    return storedCart ? JSON.parse(storedCart) : { products: [] };
  } catch (error) {
    console.error("Failed to load cart from storage:", error);
    return { products: [] };
  }
};

const saveCartToStorage = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

/* ================= ASYNC THUNKS ================= */

// FETCH CART
export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async ({ userId, guestId }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        { params: { userId, guestId } }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Failed to fetch cart" });
    }
  }
);

// ADD TO CART
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ productId, quantity, size, color, guestId, userId }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        { productId, quantity, size, color, guestId, userId }
      );
      return response.data; // This should be the full updated cart object
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Failed to add to cart" });
    }
  }
);

// UPDATE QUANTITY
export const updateCartItemQuantity = createAsyncThunk(
  "cart/updateItem",
  async ({ productId, quantity, size, color, guestId, userId }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        { productId, quantity, size, color, guestId, userId }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Update failed" });
    }
  }
);

// REMOVE ITEM
export const removeFromCart = createAsyncThunk(
  "cart/removeItem",
  async ({ productId, size, color, guestId, userId }, { rejectWithValue }) => {
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        { data: { productId, size, color, guestId, userId } }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Removal failed" });
    }
  }
);

/* ================= SLICE DEFINITION ================= */

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: loadCartFromStorage(), // Key is now 'cart' to match your components
    loading: false,
    error: null,
  },
  reducers: {
    clearCart: (state) => {
      state.cart = { products: [] };
      localStorage.removeItem("cart");
    },
  },
  extraReducers: (builder) => {
    builder
      // Unified Pending State
      .addMatcher(
        (action) => action.type.startsWith("cart/") && action.type.endsWith("/pending"),
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )
      // Unified Fulfilled State (Updates cart and saves to LocalStorage)
      .addMatcher(
        (action) => action.type.startsWith("cart/") && action.type.endsWith("/fulfilled"),
        (state, action) => {
          state.loading = false;
          // IMPORTANT: This replaces the state with whatever the server returns
          state.cart = action.payload; 
          saveCartToStorage(action.payload);
        }
      )
      // Unified Rejected State
      .addMatcher(
        (action) => action.type.startsWith("cart/") && action.type.endsWith("/rejected"),
        (state, action) => {
          state.loading = false;
          state.error = action.payload?.message || "An error occurred";
        }
      );
  },
});

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;