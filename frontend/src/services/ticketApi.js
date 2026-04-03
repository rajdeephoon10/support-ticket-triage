import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5001/api",
  timeout: 4000,
});

export async function analyzeTicket(payload) {
  const response = await apiClient.post("/tickets/analyze", payload);
  return response.data;
}

export async function fetchTickets() {
  const response = await apiClient.get("/tickets");
  return response.data;
}
