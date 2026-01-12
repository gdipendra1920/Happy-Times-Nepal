import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

/* ------------------ Helpers ------------------ */

// Get user from localStorage
const userFromStorage = localStorage.getItem("userInfo")
  ? JSON.parse(localStorage.getItem("userInfo"))
  : null;

// Get or generate guest ID
const getGuestId = () => {
  const existingGuestId = localStorage.getItem("guestId");
  if (existingGuestId) return existingGuestId;

  const newGuestId = `guest_${new Date().getTime()}`;
  localStorage.setItem("guestId", newGuestId);
  return newGuestId;
};

/* ------------------ Initial State ------------------ */

const initialState = {
  user: userFromStorage,
  guestId: getGuestId(),
  loading: false,
  error: null,
};

/* ------------------ Async Thunks ------------------ */

// Login
export const login = createAsyncThunk(
  "auth/login",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/users/login`,
        userData
      );

      // Save to storage
      localStorage.setItem("userInfo", JSON.stringify(response.data));
      localStorage.setItem("userToken", response.data.token);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Login failed" }
      );
    }
  }
);

// Register
export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/users/register`,
        userData
      );

      localStorage.setItem("userInfo", JSON.stringify(response.data));
      localStorage.setItem("userToken", response.data.token);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Registration failed" }
      );
    }
  }
);

/* ------------------ Slice ------------------ */

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // UPDATED LOGOUT: Ensures everything is wiped clean
    logout: (state) => {
      state.user = null;
      state.error = null;
      state.loading = false;
      
      // Reset guest identity
      const newGuestId = `guest_${new Date().getTime()}`;
      state.guestId = newGuestId;

      // Clear all auth-related storage
      localStorage.removeItem("userInfo");
      localStorage.removeItem("userToken");
      localStorage.setItem("guestId", newGuestId);
    },
    generateNewGuestId: (state) => {
      state.guestId = `guest_${new Date().getTime()}`;
      localStorage.setItem("guestId", state.guestId);
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null; // Clear any previous errors on success
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Login failed";
      })

      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Registration failed";
      });
  },
});

/* ------------------ Exports ------------------ */

export const { logout, generateNewGuestId, clearAuthError } = authSlice.actions;
export default authSlice.reducer;