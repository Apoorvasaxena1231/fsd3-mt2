const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Request failed.");
  return data;
}

export const getEvents = (search = "") =>
  request(`${API_URL}/events${search ? `?search=${encodeURIComponent(search)}` : ""}`);

export const addEvent = (event) =>
  request(`${API_URL}/events`, { method: "POST", body: JSON.stringify(event) });

export const removeEvent = (id) =>
  request(`${API_URL}/events/${id}`, { method: "DELETE" });
