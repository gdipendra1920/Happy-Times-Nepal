import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// This is the "Messenger" that tells the server to create an order
export const createCheckout = createAsyncThunk(
  "checkout/create",
  async (orderData, { rejectWithValue }) => {
    try {
      // 1. Get your secret "Login Token" from your computer's memory
      const token = localStorage.getItem("userToken");

      // 2. Send the order info to your backend server
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/checkout`,
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // 3. The server sends back an ID for this order
      return response.data; 
    } catch (error) {
      // If something goes wrong (like no internet), tell the app
      return rejectWithValue(error.response.data.message || "Something went wrong");
    }
  }
);