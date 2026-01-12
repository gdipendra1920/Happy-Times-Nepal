import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api/products`;

/* ================= FETCH PRODUCTS WITH FILTERS (FIXED) ================= */
export const fetchProductsByFilters = createAsyncThunk(
  "products/fetchByFilters",
  async (filters, { rejectWithValue }) => { // 1. Remove getState, use filters directly
    try {
      const query = new URLSearchParams();
      
      // 2. Loop through the filters passed from the component
      Object.entries(filters).forEach(([key, value]) => {
        if (value && value !== "all") { // Ensure we don't send "all" strings
          query.append(key, value);
        }
      });

      const response = await axios.get(`${API_URL}?${query.toString()}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch products"
      );
    }
  }
);
/* ================= FETCH SINGLE PRODUCT ================= */
export const fetchProductDetails = createAsyncThunk(
  "products/fetchDetails",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch product"
      );
    }
  }
);

/* ================= UPDATE PRODUCT ================= */
export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, productData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_URL}/${id}`,
        productData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update product"
      );
    }
  }
);

/* ================= FETCH SIMILAR PRODUCTS ================= */
export const fetchSimilarProducts = createAsyncThunk(
  "products/fetchSimilarProducts",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/similar/${id}`
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Could not fetch similar products"
      );
    }
  }
);

/* ================= SLICE ================= */
const productsSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    selectedProduct: null,
    similarProducts: [],

    loadingList: false,
    loadingDetails: false,
    loadingSimilar: false,
    updating: false,

    error: null,

    filters: {
      collection: "",
      category: "",
      size: "",
      color: "",
      gender: "",
      minPrice: "",
      maxPrice: "",
      sortBy: "",
      search: "",
      material: "",
      brand: "",
      limit: 20,
    },
  },

  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },

    clearFilters: (state) => {
      Object.keys(state.filters).forEach(
        (key) => (state.filters[key] = "")
      );
      state.filters.limit = 20;
    },

    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
      state.similarProducts = [];
    },
  },

  extraReducers: (builder) => {
    builder
      /* ---------- PRODUCT LIST ---------- */
      .addCase(fetchProductsByFilters.pending, (state) => {
        state.loadingList = true;
        state.error = null;
      })
      .addCase(fetchProductsByFilters.fulfilled, (state, action) => {
        state.loadingList = false;
        state.products = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(fetchProductsByFilters.rejected, (state, action) => {
        state.loadingList = false;
        state.error = action.payload;
      })

      /* ---------- PRODUCT DETAILS ---------- */
      .addCase(fetchProductDetails.pending, (state) => {
        state.loadingDetails = true;
        state.error = null;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.loadingDetails = false;
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.loadingDetails = false;
        state.error = action.payload;
      })

      /* ---------- SIMILAR PRODUCTS ---------- */
      .addCase(fetchSimilarProducts.pending, (state) => {
        state.loadingSimilar = true;
      })
      .addCase(fetchSimilarProducts.fulfilled, (state, action) => {
        state.loadingSimilar = false;
        state.similarProducts = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(fetchSimilarProducts.rejected, (state, action) => {
        state.loadingSimilar = false;
        state.error = action.payload;
      })

      /* ---------- UPDATE PRODUCT ---------- */
      .addCase(updateProduct.pending, (state) => {
        state.updating = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.updating = false;

        const updatedProduct = action.payload;
        const index = state.products.findIndex(
          (p) => p._id === updatedProduct._id
        );

        if (index !== -1) {
          state.products[index] = updatedProduct;
        }

        state.selectedProduct = updatedProduct;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.updating = false;
        state.error = action.payload;
      });
  },
});

export const {
  setFilters,
  clearFilters,
  clearSelectedProduct,
} = productsSlice.actions;

export default productsSlice.reducer;
