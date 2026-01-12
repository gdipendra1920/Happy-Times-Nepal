import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Async Thunk to fetch all users (Admin Only)
export const fetchAllUsers = createAsyncThunk(
  "admin/fetchAllUsers",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/users`,
        {
          headers: { Authorization: `Bearer ${auth.user.token}` },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Async thunk to add a new user (Admin only)
export const addUser = createAsyncThunk(
  "admin/addUser",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/users`, // Fixed: Backticks and URL
        userData,
        {
          headers: {
            // Fixed: Corrected template literal and removed "ubeltaldi" typo
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      // Return the backend error message to the Redux state
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong" }
      );
    }
  }
);

// Async Thunk to update user role
export const updateUserRole = createAsyncThunk(
  "admin/updateUserRole",
  async ({ id, name, email, role }, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const response = await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/users/${id}`,
        { name, email, role },
        {
          headers: { Authorization: `Bearer ${auth.user.token}` },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Async Thunk to delete a user
export const deleteUser = createAsyncThunk(
  "admin/deleteUser",
  async (id, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/users/${id}`,
        {
          headers: { Authorization: `Bearer ${auth.user.token}` },
        }
      );
      return id;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Users
      .addCase(fetchAllUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })
      // Update User Role
      .addCase(updateUserRole.fulfilled, (state, action) => {
        state.loading = false;

        // Logic: Use action.meta.arg if action.payload is ambiguous.
        // action.meta.arg contains the { id, role, ... } you sent to the API.
        const { id, role } = action.meta.arg;

        const index = state.users.findIndex((u) => u._id === id);

        if (index !== -1) {
          // Update the specific field immediately in the state
          state.users[index].role = role;
        }
      })
      // Delete User
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter((user) => user._id !== action.payload);
      })

      .addCase(addUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.loading = false;
        // Push the new user from the payload into the users array
        state.users.push(action.payload.user);
      })
      .addCase(addUser.rejected, (state, action) => {
        state.loading = false;
        // Fixed: Changed payload-messagel to payload.message
        state.error = action.payload?.message || "Failed to add user";
      });
  },
});

export default adminSlice.reducer;
