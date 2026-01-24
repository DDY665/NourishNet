import axios from "axios";

const API_URL = "http://localhost:5001/api";

/* ===================== AXIOS INSTANCE ===================== */
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // REQUIRED for sessions
  headers: {
    "Content-Type": "application/json"
  }
});

/* ===================== DASHBOARD ===================== */
export const fetchDashboardData = async () => {
  const res = await api.get("/dashboard-data");
  return res.data;
};

/* ===================== ADD FOOD ===================== */
export const addFood = async (data) => {
  const res = await api.post("/add-food", data);
  return res.data;
};

/* ===================== ACCEPT / DELETE FOOD ===================== */
export const acceptFood = async (id, quantity) => {
  const res = await api.post(`/delete-food/${id}`, { quantity });
  return res.data;
};

/* ===================== CLEAR ACCEPTED FOOD ===================== */
export const clearAcceptedFood = async () => {
  const res = await api.post("/clear-accepted-food");
  return res.data;
};

/* ===================== AUTH ===================== */
export const login = async (data) => {
  const res = await api.post("/login", data);
  return res.data;
};

export const orgSignup = async (data) => {
  const res = await api.post("/osignup", data);
  return res.data;
};

export const volunteerSignup = async (data) => {
  const res = await api.post("/volsignup", data);
  return res.data;
};

/* ===================== BACKEND TEST ===================== */
export const testBackend = async () => {
  const res = await api.get("/");
  return res.data;
};

export default api;
