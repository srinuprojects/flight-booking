import { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { api } from "../api/client";

function formatTime(dt) {
  return new Date(dt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}
function formatDate(dt) {
  return new Date(dt).toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
}
function getDuration(dep, arr) {
  const diff = (new Date(arr) - new Date(dep)) / 60000;
  return `${Math.floor(diff / 60)}h ${diff % 60}m`;
}

export default function BookingPage() {
  const { flightId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const flight = state?.flight;

  const [seatNumber, setSeatNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(null);

  const userId = localStorage.getItem("user_id");

  if (!flight) return (
    <div style={{ textAlign: "center", padding: "4rem", color: "#888" }}>
      Flight not found.{" "}
      <button onClick={() => navigate("/flights")} style={{ color: "#0077b6", background: "none", fontWeight: "700" }}>
        Go back
      </button>
    </div>
  );

  if (!userId) return (
    <div style={{ textAlign: "center", padding: "4rem", color: "#888" }}>
      Please{" "}
      <button onClick={() => navigate("/register")} style={{ color: "#0077b6", background: "none", fontWeight: "700" }}>
        register
      </button>{" "}
      to book a flight.
    </div>
  );

  async function handleBook(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const booking = await api.createBooking(userId, { flight_id: flight.id, seat_number: seatNumber || null });
      setConfirmed(booking);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (confirmed) return (
    <div style={{ maxWidth: "520px", margin: "3rem auto", padding: "0 1rem" }}>
      <div style={{
        background: "#fff", borderRadius: "20px",
        padding: "2.5rem", boxShadow: "0 4px 24px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🎉</div>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "800", color: "#1a1a2e", marginBottom: "0.5rem" }}>
          Booking Confirmed!
        </h2>
        <div style={{
          background: "#f0f9ff", border: "1.5px dashed #00b4d8",
          borderRadius: "12px", padding: "1rem", margin: "1.5rem 0",
        }}>
          <div style={{ fontSize: "0.75rem", color: "#0077b6", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px" }}>
            Booking Reference
          </div>
          <div style={{ fontSize: "2rem", fontWeight: "800", color: "#0077b6", letterSpacing: "2px", marginTop: "4px" }}>
            {confirmed.booking_reference}
          </div>
        </div>
        <div style={{ color: "#555", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
          {flight.origin} → {flight.destination} &nbsp;|&nbsp; {formatDate(flight.departure_time)}
        </div>
        <button onClick={() => navigate("/my-bookings")} style={{
          width: "100%", padding: "13px",
          background: "linear-gradient(135deg, #00b4d8, #0077b6)",
          color: "#fff", borderRadius: "12px",
          fontWeight: "700", fontSize: "1rem",
        }}>
          View My Bookings
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: "580px", margin: "2rem auto", padding: "0 1rem" }}>
      {/* Flight Summary */}
      <div style={{
        background: "#fff", borderRadius: "16px",
        padding: "1.5rem", boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        marginBottom: "1rem",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
          <div>
            <div style={{ fontWeight: "700", fontSize: "0.875rem", color: "#1a1a2e" }}>{flight.airline}</div>
            <div style={{ fontSize: "0.75rem", color: "#999" }}>{flight.flight_number}</div>
          </div>
          <div style={{
            background: "#e8f4fd", color: "#0077b6",
            padding: "4px 12px", borderRadius: "6px",
            fontSize: "0.8rem", fontWeight: "700",
          }}>Non-stop</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: "800", color: "#1a1a2e" }}>{formatTime(flight.departure_time)}</div>
            <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "#0077b6" }}>{flight.origin}</div>
            <div style={{ fontSize: "0.75rem", color: "#888" }}>{formatDate(flight.departure_time)}</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "0.75rem", color: "#888" }}>{getDuration(flight.departure_time, flight.arrival_time)}</div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", margin: "4px 0" }}>
              <div style={{ width: "40px", height: "1.5px", background: "#dde" }} />
              <span>✈</span>
              <div style={{ width: "40px", height: "1.5px", background: "#dde" }} />
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "2rem", fontWeight: "800", color: "#1a1a2e" }}>{formatTime(flight.arrival_time)}</div>
            <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "#0077b6" }}>{flight.destination}</div>
            <div style={{ fontSize: "0.75rem", color: "#888" }}>{formatDate(flight.arrival_time)}</div>
          </div>
        </div>
      </div>

      {/* Booking Form */}
      <div style={{
        background: "#fff", borderRadius: "16px",
        padding: "1.5rem", boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
      }}>
        <h2 style={{ fontWeight: "800", fontSize: "1.1rem", color: "#1a1a2e", marginBottom: "1.25rem" }}>
          Booking Details
        </h2>

        {[
          ["Seats Available", `${flight.available_seats} seats`],
          ["Base Fare", `₹${Number(flight.price).toLocaleString("en-IN")}`],
          ["Taxes & Fees", "Included"],
        ].map(([label, value]) => (
          <div key={label} style={{
            display: "flex", justifyContent: "space-between",
            padding: "10px 0", borderBottom: "1px solid #f5f5f5",
            fontSize: "0.9rem",
          }}>
            <span style={{ color: "#666" }}>{label}</span>
            <span style={{ fontWeight: "600", color: "#1a1a2e" }}>{value}</span>
          </div>
        ))}

        <div style={{
          display: "flex", justifyContent: "space-between",
          padding: "14px 0", marginBottom: "1rem",
        }}>
          <span style={{ fontWeight: "700", fontSize: "1rem" }}>Total</span>
          <span style={{ fontWeight: "800", fontSize: "1.4rem", color: "#0077b6" }}>
            ₹{Number(flight.price).toLocaleString("en-IN")}
          </span>
        </div>

        {error && (
          <div style={{
            background: "#ffebee", color: "#c62828",
            padding: "10px 14px", borderRadius: "10px",
            fontSize: "0.875rem", marginBottom: "1rem",
          }}>{error}</div>
        )}

        <form onSubmit={handleBook}>
          <label style={{
            display: "block", fontSize: "0.8rem", fontWeight: "700",
            color: "#0077b6", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "6px",
          }}>Seat Number (optional)</label>
          <input
            style={{
              width: "100%", padding: "11px 14px",
              border: "1.5px solid #e8edf2", borderRadius: "10px",
              fontSize: "0.95rem", background: "#f8fafc",
              marginBottom: "1rem",
            }}
            placeholder="e.g. 12A, 24B"
            value={seatNumber}
            onChange={(e) => setSeatNumber(e.target.value)}
          />
          <button type="submit" disabled={loading} style={{
            width: "100%", padding: "13px",
            background: "linear-gradient(135deg, #00b4d8, #0077b6)",
            color: "#fff", borderRadius: "12px",
            fontSize: "1rem", fontWeight: "700",
            boxShadow: "0 4px 15px rgba(0,119,182,0.3)",
          }}>
            {loading ? "Confirming..." : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
}
