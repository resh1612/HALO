import API from "./axios";

export const getWorkers = () => API.get("/workers");