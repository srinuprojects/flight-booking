import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";

function formatTime(dt) {
  return new Date(dt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}
function formatDate(dt) {
  return new Date(dt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

const STATUS_STYLES = {
  confirmed: { background: "#e8f5e9", color: "#2e7d32", label: "✓ Confirmed" },
  pending:   { background: "#fff3e0", color: "#e65100", label: "⏳ Pending" },
  cancelled: { background: "#ffebee", color: "#c62828", label: "✕ Cancelled" },
};

export default function MyBookingsPage() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("user_id");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (!userId) { navigate("/register"); return; }
    api.getMyBookings(userId)
      .then(setBookings)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleCancel(bookingId) {
    if (!confirm("Are you sure you want to cancel this booking?")) return;
    try {
      await api.cancelBooking(bookingId);
      setBookings(bookings.map((b) => b.id === bookingId ? { ...b, status: "cancelled" } : b));
    } catch (err) {
      setError(err.message);
    }
  }

  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div style={{ maxWidth: "800px", margin: "2rem auto", padding: "0 1rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h1 style={{ fontSize: "1.6rem", fontWeight: "800", color: "#1a1a2e" }}>My Bookings</h1>
        <button onClick={() => navigate("/flights")} style={{
          padding: "8px 20px",
          background: "linear-gradient(135deg, #00b4d8, #0077b6)",
          color: "#fff", borderRadius: "10px", fontWeight: "700", fontSize: "0.875rem",
        }}>+ New Booking</button>
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem" }}>
        {["all", "confirmed", "cancelled"].map((f) => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: "6px 18px", borderRadius: "20px",
            fontSize: "0.85rem", fontWeight: "600",
            background: filter === f ? "#e8f4fd" : "#fff",
            color: filter === f ? "#0077b6" : "#888",
            border: filter === f ? "1.5px solid #00b4d8" : "1.5px solid #e8edf2",
          }}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f === "all" ? ` (${bookings.length})` : ` (${bookings.filter(b => b.status === f).length})`}
          </button>
        ))}
      </div>

      {error && (
        <div style={{ background: "#ffebee", color: "#c62828", padding: "12px 16px", borderRadius: "10px", marginBottom: "1rem" }}>
          {error}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "#888" }}>Loading bookings...</div>
      ) : filtered.length === 0 ? (
        <div style={{
          background: "#fff", borderRadius: "16px", padding: "3rem",
          textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎫</div>
          <p style={{ color: "#888", marginBottom: "1.5rem" }}>No bookings found.</p>
          <button onClick={() => navigate("/flights")} style={{
            padding: "10px 28px",
            background: "linear-gradient(135deg, #00b4d8, #0077b6)",
            color: "#fff", borderRadius: "10px", fontWeight: "700",
          }}>Browse Flights</button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {filtered.map((booking) => {
            const s = STATUS_STYLES[booking.status] || STATUS_STYLES.pending;
            return (
              <div key={booking.id} style={{
                background: "#fff", borderRadius: "16px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                overflow: "hidden",
                border: "1.5px solid #f0f4f8",
              }}>
                {/* Card header */}
                <div style={{
                  background: "#f8fafc", padding: "12px 1.5rem",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  borderBottom: "1px solid #f0f4f8",
                }}>
                  <div>
                    <span style={{ fontSize: "0.75rem", color: "#888", marginRight: "8px" }}>Booking Ref</span>
                    <span style={{ fontWeight: "800", color: "#0077b6", letterSpacing: "1px" }}>
                      {booking.booking_reference}
                    </span>
                  </div>
                  <span style={{
                    padding: "4px 14px", borderRadius: "20px",
                    fontSize: "0.78rem", fontWeight: "700",
                    background: s.background, color: s.color,
                  }}>{s.label}</span>
                </div>

                {/* Card body */}
                <div style={{ padding: "1.25rem 1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                    {/* Route */}
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                      <div>
                        <div style={{ fontSize: "1.4rem", fontWeight: "800", color: "#1a1a2e" }}>
                          {formatTime(booking.flight.departure_time)}
                        </div>
                        <div style={{
                          fontSize: "0.85rem", fontWeight: "700", color: "#0077b6",
                          background: "#e8f4fd", padding: "2px 10px", borderRadius: "6px", marginTop: "4px",
                        }}>{booking.flight.origin}</div>
                      </div>
                      <div style={{ textAlign: "center", padding: "0 0.5rem" }}>
                        <div style={{ fontSize: "0.7rem", color: "#888", marginBottom: "4px" }}>
                          {booking.flight.airline}
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                          <div style={{ width: "30px", height: "1.5px", background: "#dde" }} />
                          <span style={{ color: "#0077b6" }}>✈</span>
                          <div style={{ width: "30px", height: "1.5px", background: "#dde" }} />
                        </div>
                        <div style={{ fontSize: "0.7rem", color: "#bbb", marginTop: "4px" }}>
                          {booking.flight.flight_number}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: "1.4rem", fontWeight: "800", color: "#1a1a2e" }}>
                          {formatTime(booking.flight.arrival_time)}
                        </div>
                        <div style={{
                          fontSize: "0.85rem", fontWeight: "700", color: "#0077b6",
                          background: "#e8f4fd", padding: "2px 10px", borderRadius: "6px", marginTop: "4px",
                        }}>{booking.flight.destination}</div>
                      </div>
                    </div>

                    {/* Price + Cancel */}
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "1.4rem", fontWeight: "800", color: "#1a1a2e" }}>
                        ₹{Number(booking.total_price).toLocaleString("en-IN")}
                      </div>
                      {booking.seat_number && (
                        <div style={{ fontSize: "0.8rem", color: "#888", marginTop: "4px" }}>
                          Seat: <strong>{booking.seat_number}</strong>
                        </div>
                      )}
                      {booking.status === "confirmed" && (
                        <button onClick={() => handleCancel(booking.id)} style={{
                          marginTop: "8px", padding: "6px 16px",
                          background: "#ffebee", color: "#c62828",
                          borderRadius: "8px", fontWeight: "600", fontSize: "0.8rem",
                        }}>Cancel</button>
                      )}
                    </div>
                  </div>

                  <div style={{ fontSize: "0.8rem", color: "#aaa", borderTop: "1px solid #f5f5f5", paddingTop: "10px" }}>
                    {formatDate(booking.flight.departure_time)} &nbsp;·&nbsp; Booked on {formatDate(booking.created_at)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
