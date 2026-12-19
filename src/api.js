const API_URL = "http://localhost:3000";

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText}`);
  }
  return response.json();
}

export function fetchDoctors() {
  return request(`${API_URL}/doctors`);
}

export function fetchAppointments() {
  return request(`${API_URL}/appointments`);
}

export function createAppointment(appointment) {
  return request(`${API_URL}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(appointment)
  });
}