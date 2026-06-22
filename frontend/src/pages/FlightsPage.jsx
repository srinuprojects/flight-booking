import { useState, useEffect } from "react";
import { api } from "../api/client";
import FlightCard from "../components/FlightCard";

const TRIP_TYPES = ["One Way", "Round Trip", "Multi City"];
const CLASSES = ["Economy", "Premium Economy", "Business", "First Class"];

export default function FlightsPage() {
  const [tripType, setTripType] = useState("One Way");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState("Economy");
  const [showClassMenu, setShowClassMenu] = useState(false);

  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  function swapCities() {
    setOrigin(destination);
    setDestination(origin);
  }

  async function handleSearch(e) {
    e.preventDefault();
    setLoading(true);
    setSearched(true);
    setError("");
    try {
      const params = {};
      if (origin) params.origin = origin.toUpperCase();
      if (destination) params.destination = destination.toUpperCase();
      const data = await api.searchFlights(params);
      setFlights(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Hero Section */}
      <div style={{
        background: "linear-gradient(160deg, #0a2342 0%, #0077b6 50%, #00b4d8 100%)",
        padding: "3rem 1rem 5rem",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Background decoration */}
        <div style={{
          position: "absolute", top: 0, right: 0, bottom: 0, left: 0,
          backgroundImage: "radial-gradient(circle at 80% 50%, rgba(0,180,216,0.3) 0%, transparent 60%)",
        }} />

        <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative" }}>
          <h1 style={{
            color: "#fff", fontSize: "2rem", fontWeight: "800",
            marginBottom: "0.5rem", textAlign: "center",
          }}>
            Find Your Next Flight
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", textAlign: "center", marginBottom: "2rem" }}>
            Search hundreds of flights at the best prices
          </p>

          {/* Search Card */}
          <div style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "1.5rem",
            boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
          }}>
            {/* Trip Type Tabs */}
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem" }}>
              {TRIP_TYPES.map((t) => (
                <button
                  key={t}
                  onClick={() => setTripType(t)}
                  style={{
                    padding: "6px 18px",
                    borderRadius: "20px",
                    fontSize: "0.85rem",
                    fontWeight: "600",
                    background: tripType === t ? "#e8f4fd" : "transparent",
                    color: tripType === t ? "#0077b6" : "#888",
                    border: tripType === t ? "1.5px solid #00b4d8" : "1.5px solid transparent",
                    transition: "all 0.2s",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Search Fields */}
            <form onSubmit={handleSearch}>
              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr auto 1fr 1fr auto auto auto",
                gap: "0.75rem",
                alignItems: "center",
              }}>
                {/* From */}
                <div style={fieldBox}>
                  <label style={fieldLabel}>From</label>
                  <input
                    style={fieldInput}
                    placeholder="City or Airport"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                  />
                  {origin && <div style={codeTag}>{origin.slice(0,3).toUpperCase()}</div>}
                </div>

                {/* Swap */}
                <button
                  type="button"
                  onClick={swapCities}
                  style={{
                    width: "36px", height: "36px",
                    background: "#f0f4f8",
                    borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1rem", color: "#0077b6",
                    flexShrink: 0,
                  }}
                >⇄</button>

                {/* To */}
                <div style={fieldBox}>
                  <label style={fieldLabel}>To</label>
                  <input
                    style={fieldInput}
                    placeholder="City or Airport"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                  {destination && <div style={codeTag}>{destination.slice(0,3).toUpperCase()}</div>}
                </div>

                {/* Date */}
                <div style={fieldBox}>
                  <label style={fieldLabel}>Depart</label>
                  <input
                    style={fieldInput}
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>

                {/* Passengers */}
                <div style={{ ...fieldBox, minWidth: "90px" }}>
                  <label style={fieldLabel}>Passengers</label>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <button type="button" onClick={() => setPassengers(Math.max(1, passengers - 1))}
                      style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#f0f4f8", fontWeight: "700", fontSize: "1rem", color: "#0077b6" }}>−</button>
                    <span style={{ fontWeight: "700", fontSize: "1rem" }}>{passengers}</span>
                    <button type="button" onClick={() => setPassengers(Math.min(9, passengers + 1))}
                      style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#f0f4f8", fontWeight: "700", fontSize: "1rem", color: "#0077b6" }}>+</button>
                  </div>
                </div>

                {/* Class */}
                <div style={{ position: "relative" }}>
                  <div style={{ ...fieldBox, cursor: "pointer", minWidth: "130px" }}
                    onClick={() => setShowClassMenu(!showClassMenu)}>
                    <label style={{ ...fieldLabel, cursor: "pointer" }}>Class</label>
                    <div style={{ fontSize: "0.9rem", fontWeight: "600", color: "#1a1a2e" }}>
                      {cabinClass} ▾
                    </div>
                  </div>
                  {showClassMenu && (
                    <div className="dropdown-menu">
                      {CLASSES.map((c) => (
                        <div key={c} className="dropdown-item"
                          onClick={() => { setCabinClass(c); setShowClassMenu(false); }}
                          style={{ fontWeight: cabinClass === c ? "700" : "400", color: cabinClass === c ? "#0077b6" : "#333" }}>
                          {c}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Search Button */}
                <button type="submit" style={{
                  background: "linear-gradient(135deg, #00b4d8, #0077b6)",
                  color: "#fff",
                  padding: "14px 28px",
                  borderRadius: "12px",
                  fontWeight: "700",
                  fontSize: "1rem",
                  whiteSpace: "nowrap",
                  boxShadow: "0 4px 15px rgba(0,119,182,0.4)",
                }}>
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Results */}
      <div style={{ maxWidth: "900px", margin: "-2rem auto 2rem", padding: "0 1rem" }}>
        {error && (
          <div style={{ background: "#ffebee", color: "#c62828", padding: "12px 16px", borderRadius: "10px", marginBottom: "1rem" }}>
            {error}
          </div>
        )}

        {loading ? (
          <div style={emptyBox}>
            <div style={{ fontSize: "2rem" }}>✈</div>
            <p>Searching flights...</p>
          </div>
        ) : searched && flights.length === 0 ? (
          <div style={emptyBox}>
            <div style={{ fontSize: "2rem" }}>🔍</div>
            <p>No flights found for this route.</p>
          </div>
        ) : flights.length > 0 ? (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "1.5rem 0 1rem" }}>
              <h2 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#1a1a2e" }}>
                {flights.length} flights found
              </h2>
              <span style={{ fontSize: "0.85rem", color: "#888" }}>
                {origin.toUpperCase() || "Any"} → {destination.toUpperCase() || "Any"}
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {flights.map((flight) => <FlightCard key={flight.id} flight={flight} />)}
            </div>
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "3rem 1rem", color: "#888" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✈</div>
            <p style={{ fontSize: "1rem" }}>Enter your route above and hit Search</p>
          </div>
        )}
      </div>
    </div>
  );
}

const fieldBox = {
  background: "#f8fafc",
  border: "1.5px solid #e8edf2",
  borderRadius: "12px",
  padding: "10px 14px",
  position: "relative",
};

const fieldLabel = {
  display: "block",
  fontSize: "0.72rem",
  fontWeight: "700",
  color: "#0077b6",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  marginBottom: "4px",
};

const fieldInput = {
  background: "transparent",
  border: "none",
  fontSize: "0.95rem",
  fontWeight: "600",
  color: "#1a1a2e",
  width: "100%",
};

const codeTag = {
  position: "absolute",
  top: "8px",
  right: "10px",
  background: "#e8f4fd",
  color: "#0077b6",
  fontSize: "0.7rem",
  fontWeight: "700",
  padding: "2px 6px",
  borderRadius: "4px",
};

const emptyBox = {
  background: "#fff",
  borderRadius: "16px",
  padding: "3rem",
  textAlign: "center",
  color: "#999",
  marginTop: "1.5rem",
  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  display: "flex",
  flexDirection: "column",
  gap: "0.5rem",
  alignItems: "center",
};
