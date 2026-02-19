import { Order, PaginatedResponse } from "@/types";
import axios from "axios";
import { Platform } from "react-native";

// Determine the base URL based on the platform
// Android Emulator uses 10.0.2.2 to access localhost of the host machine
// iOS Simulator and Web use localhost
const API_URL = Platform.select({
  android: "http://10.0.2.2:8000/api", // For Android Emulator
  ios: "http://192.168.1.3:8000/api", // For iOS Physical Device
  web: "http://localhost:8000/api", // For Web
  default: "http://localhost:8000/api", // Fallback
});

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const fetchOrders = async (
  page: number = 1,
): Promise<PaginatedResponse<Order>> => {
  try {
    const response = await api.get("/requests", {
      params: { page },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching orders:", error);
    throw error;
  }
};

export const assignRequest = async (id: number): Promise<void> => {
  try {
    await api.put(`/requests/${id}/assign`);
  } catch (error) {
    console.error("Error assigning request:", error);
    throw error;
  }
};

export default api;
