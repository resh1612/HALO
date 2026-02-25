import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const loginManager = (data) => API.post("/pages/login", data);

export const registerManager = (data) => API.post("/pages/register", data);

export const getWorkers = () => API.get("/workers");