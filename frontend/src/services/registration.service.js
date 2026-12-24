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

export const getRegistrations = () => request(`${API_URL}/registrations`);

export const addRegistration = (registration) =>
  request(`${API_URL}/registrations`, {
    method: "POST",
    body: JSON.stringify(registration)
  });
