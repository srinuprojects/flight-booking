const BASE_URL = "/api/v1";

function getToken() {
  return localStorage.getItem("token");
}

async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  });

  // Token expired — log user out (but not on the login endpoint itself)
  if (res.status === 401 && !path.includes("/auth/login")) {
    localStorage.removeItem("token");
    localStorage.removeItem("user_name");
    window.location.href = "/login";
    throw new Error("Session expired. Please login again.");
  }

  const data = await res.json();
  if (!res.ok) {
    let message = "Something went wrong";
    if (Array.isArray(data.detail)) {
      // Pydantic validation errors (422) — detail is an array
      message = data.detail.map((e) => e.msg.replace("Value error, ", "")).join(". ");
    } else if (typeof data.detail === "string") {
      message = data.detail;
    }
    throw new Error(message);
  }
  return data;
}

export const api = {
  // Auth
  login: (body) => request("/auth/login", { method: "POST", body: JSON.stringify(body) }),

  // Users
  register: (body) => request("/users/register", { method: "POST", body: JSON.stringify(body) }),
  getMe: () => request("/users/me"),
  updateMe: (body) => request("/users/me", { method: "PATCH", body: JSON.stringify(body) }),

  // Flights
  searchFlights: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/flights/${query ? "?" + query : ""}`);
  },
  getFlight: (flightId) => request(`/flights/${flightId}`),

  // Bookings — no more user_id param, backend reads from JWT token
  createBooking: (body) => request("/bookings/", { method: "POST", body: JSON.stringify(body) }),
  getMyBookings: () => request("/bookings/"),
  cancelBooking: (bookingId) => request(`/bookings/${bookingId}`, { method: "DELETE" }),
};
