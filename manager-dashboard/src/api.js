const API_URL = "http://localhost:5000/api";

export const loginManager = async () => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: 99, role: "manager" })
  });
  return res.json();
};

export const getWorkers = async (token) => {
  const res = await fetch(`${API_URL}/manager/workers`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.json();
};

export const getAlerts = async (token) => {
  const res = await fetch(`${API_URL}/manager/alerts`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.json();
};