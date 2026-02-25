import API from "./axios";


export const login = (data) => API.post("/auth/login", data);