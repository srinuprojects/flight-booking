const BASE_URL = "/api/v1";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || "Something went wrong");
  return data;
}

export const api = {
  // Users
  register: (body) => request("/users/register", { method: "POST", body: JSON.stringify(body) }),
  getUser: (userId) => request(`/users/${userId}`),

  // Flights
  searchFlights: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/flights/${query ? "?" + query : ""}`);
  },
  getFlight: (flightId) => request(`/flights/${flightId}`),

  // Bookings
  createBooking: (userId, body) =>
    request(`/bookings/?user_id=${userId}`, { method: "POST", body: JSON.stringify(body) }),
  getMyBookings: (userId) => request(`/bookings/?user_id=${userId}`),
  cancelBooking: (bookingId) => request(`/bookings/${bookingId}`, { method: "DELETE" }),
};
