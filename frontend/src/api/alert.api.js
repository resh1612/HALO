import API from "./axios";

// Get all alerts
export const getAlerts = () => API.get("/alerts");

// Create new alert
export const createAlert = (data) => API.post("/alerts", data);

// Delete alert
export const deleteAlert = (id) => API.delete(`/alerts/${id}`);