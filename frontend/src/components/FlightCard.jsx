import { useNavigate } from "react-router-dom";

function formatTime(dt) {
  return new Date(dt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

function formatDate(dt) {
  return new Date(dt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}

function getDuration(dep, arr) {
  const diff = (new Date(arr) - new Date(dep)) / 60000;
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  return `${h}h ${m}m`;
}

export default function FlightCard({ flight }) {
  const navigate = useNavigate();
  const isFull = flight.available_seats === 0;

  return (
    <div style={{
      background: "#fff",
      borderRadius: "16px",
      padding: "1.25rem 1.5rem",
      boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "1rem",
      border: "1.5px solid #f0f4f8",
      transition: "box-shadow 0.2s",
    }}>
      {/* Airline */}
      <div style={{ minWidth: "120px" }}>
        <div style={{
          width: "40px", height: "40px",
          background: "linear-gradient(135deg, #e8f4fd, #cce8f9)",
          borderRadius: "10px",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.2rem", marginBottom: "6px",
        }}>✈</div>
        <div style={{ fontWeight: "700", fontSize: "0.875rem", color: "#1a1a2e" }}>{flight.airline}</div>
        <div style={{ fontSize: "0.75rem", color: "#999", marginTop: "2px" }}>{flight.flight_number}</div>
      </div>

      {/* Route */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "1rem" }}>
        {/* Departure */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#1a1a2e", letterSpacing: "-0.5px" }}>
            {formatTime(flight.departure_time)}
          </div>
          <div style={{ fontSize: "0.75rem", color: "#888" }}>{formatDate(flight.departure_time)}</div>
          <div style={{
            fontSize: "0.85rem", fontWeight: "700", color: "#0077b6",
            background: "#e8f4fd", padding: "2px 10px", borderRadius: "6px", marginTop: "4px",
          }}>{flight.origin}</div>
        </div>

        {/* Duration line */}
        <div style={{ flex: 1, textAlign: "center" }}>
          <div style={{ fontSize: "0.75rem", color: "#888", marginBottom: "4px" }}>
            {getDuration(flight.departure_time, flight.arrival_time)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <div style={{ flex: 1, height: "1.5px", background: "#dde" }} />
            <span style={{ fontSize: "0.8rem", color: "#0077b6" }}>✈</span>
            <div style={{ flex: 1, height: "1.5px", background: "#dde" }} />
          </div>
          <div style={{ fontSize: "0.7rem", color: "#bbb", marginTop: "4px" }}>Non-stop</div>
        </div>

        {/* Arrival */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#1a1a2e", letterSpacing: "-0.5px" }}>
            {formatTime(flight.arrival_time)}
          </div>
          <div style={{ fontSize: "0.75rem", color: "#888" }}>{formatDate(flight.arrival_time)}</div>
          <div style={{
            fontSize: "0.85rem", fontWeight: "700", color: "#0077b6",
            background: "#e8f4fd", padding: "2px 10px", borderRadius: "6px", marginTop: "4px",
          }}>{flight.destination}</div>
        </div>
      </div>

      {/* Seats badge */}
      <div style={{ textAlign: "center", minWidth: "80px" }}>
        <div style={{
          fontSize: "0.75rem", fontWeight: "600",
          color: flight.available_seats < 10 ? "#e53935" : "#43a047",
          background: flight.available_seats < 10 ? "#ffebee" : "#e8f5e9",
          padding: "4px 10px", borderRadius: "6px",
        }}>
          {isFull ? "Sold Out" : `${flight.available_seats} left`}
        </div>
      </div>

      {/* Price + Book */}
      <div style={{ textAlign: "right", minWidth: "120px" }}>
        <div style={{ fontSize: "1.6rem", fontWeight: "800", color: "#1a1a2e" }}>
          ₹{Number(flight.price).toLocaleString("en-IN")}
        </div>
        <div style={{ fontSize: "0.72rem", color: "#aaa", marginBottom: "8px" }}>per person</div>
        <button
          disabled={isFull}
          onClick={() => navigate(`/flights/${flight.id}/book`, { state: { flight } })}
          style={{
            background: isFull ? "#f0f0f0" : "linear-gradient(135deg, #00b4d8, #0077b6)",
            color: isFull ? "#aaa" : "#fff",
            padding: "9px 22px",
            borderRadius: "10px",
            fontWeight: "700",
            fontSize: "0.875rem",
            boxShadow: isFull ? "none" : "0 4px 12px rgba(0,119,182,0.3)",
            transition: "all 0.2s",
          }}
        >
          {isFull ? "Full" : "Book Now"}
        </button>
      </div>
    </div>
  );
}
