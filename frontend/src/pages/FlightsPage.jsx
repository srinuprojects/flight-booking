import { useState, useEffect } from "react";
import { api } from "../api/client";
import FlightCard from "../components/FlightCard";

const TRIP_TYPES = ["Oneway", "Return", "Multicity"];
const CLASSES = [
  { label: "Economy", icon: "💺" },
  { label: "Premium Economy", icon: "🪑" },
  { label: "Business", icon: "🛋️" },
  { label: "First Class", icon: "👑" },
];
const OFFER_TABS = ["All offers", "Flight", "Forex", "Hotel", "Niyo", "Mobikwik", "Wallet", "Upi", "Net Banking"];
const RECENT_SEARCHES = [
  { from: "VTZ", to: "HYD", date: "22 Jun'26", passengers: 1 },
  { from: "VTZ", to: "HYD", date: "27 Jun'26", passengers: 1 },
];

export default function FlightsPage() {
  const [tripType, setTripType] = useState("Oneway");
  const [cabinClass, setCabinClass] = useState("Economy");
  const [showClassMenu, setShowClassMenu] = useState(false);
  const [passengers, setPassengers] = useState(1);
  const [showPassengerMenu, setShowPassengerMenu] = useState(false);
  const [activeOffer, setActiveOffer] = useState("All offers");

  const [segments, setSegments] = useState([
    { origin: "", destination: "", date: "" },
  ]);

  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  function updateSegment(index, field, value) {
    const updated = [...segments];
    updated[index][field] = value;
    setSegments(updated);
  }

  function swapSegment(index) {
    const updated = [...segments];
    const temp = updated[index].origin;
    updated[index].origin = updated[index].destination;
    updated[index].destination = temp;
    setSegments(updated);
  }

  function addSegment() {
    if (segments.length < 4)
      setSegments([...segments, { origin: "", destination: "", date: "" }]);
  }

  function removeSegment(index) {
    setSegments(segments.filter((_, i) => i !== index));
  }

  function handleTripType(type) {
    setTripType(type);
    if (type === "Oneway") setSegments([{ origin: "", destination: "", date: "" }]);
    else if (type === "Return") setSegments([{ origin: "", destination: "", date: "" }, { origin: "", destination: "", date: "" }]);
    else setSegments([{ origin: "", destination: "", date: "" }, { origin: "", destination: "", date: "" }]);
  }

  async function handleSearch(e) {
    e.preventDefault();
    setLoading(true);
    setSearched(true);
    setError("");
    try {
      const seg = segments[0];
      const params = {};
      if (seg.origin) params.origin = seg.origin.toUpperCase();
      if (seg.destination) params.destination = seg.destination.toUpperCase();
      const data = await api.searchFlights(params);
      setFlights(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div onClick={() => { setShowClassMenu(false); setShowPassengerMenu(false); }}>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(160deg, #0a2342 0%, #0d3a6e 40%, #1a6ea8 80%, #2196c4 100%)",
        padding: "2.5rem 1rem 4.5rem",
        position: "relative",
      }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>

          {/* Search Card */}
          <div style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "1.5rem",
            boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
          }}>
            {/* Top row */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              {/* Trip type tabs */}
              <div style={{ display: "flex", gap: "4px" }}>
                {TRIP_TYPES.map((t) => (
                  <button key={t} onClick={() => handleTripType(t)} style={{
                    padding: "7px 18px", borderRadius: "20px",
                    fontSize: "0.875rem", fontWeight: "600",
                    background: tripType === t ? "#e8f4fd" : "transparent",
                    color: tripType === t ? "#0077b6" : "#888",
                    border: tripType === t ? "1.5px solid #00b4d8" : "1.5px solid transparent",
                  }}>{t}</button>
                ))}
              </div>

              {/* Right controls */}
              <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                {/* Passengers */}
                <div style={{ position: "relative" }} onClick={(e) => e.stopPropagation()}>
                  <button onClick={() => { setShowPassengerMenu(!showPassengerMenu); setShowClassMenu(false); }}
                    style={{ padding: "7px 16px", borderRadius: "20px", border: "1.5px solid #e0e0e0", fontSize: "0.875rem", fontWeight: "600", color: "#333", background: "#fff" }}>
                    👤 {passengers} Passenger{passengers > 1 ? "s" : ""}
                  </button>
                  {showPassengerMenu && (
                    <div style={{
                      position: "absolute", top: "calc(100% + 8px)", left: 0,
                      background: "#fff", borderRadius: "12px",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
                      padding: "1rem", zIndex: 100, minWidth: "180px",
                    }}>
                      <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "#333", marginBottom: "10px" }}>Passengers</div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: "0.9rem", color: "#555" }}>Adults</span>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <button onClick={() => setPassengers(Math.max(1, passengers - 1))}
                            style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#f0f4f8", fontWeight: "700", fontSize: "1rem", color: "#0077b6" }}>−</button>
                          <span style={{ fontWeight: "700" }}>{passengers}</span>
                          <button onClick={() => setPassengers(Math.min(9, passengers + 1))}
                            style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#f0f4f8", fontWeight: "700", fontSize: "1rem", color: "#0077b6" }}>+</button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Class */}
                <div style={{ position: "relative" }} onClick={(e) => e.stopPropagation()}>
                  <button onClick={() => { setShowClassMenu(!showClassMenu); setShowPassengerMenu(false); }}
                    style={{ padding: "7px 16px", borderRadius: "20px", border: "1.5px solid #e0e0e0", fontSize: "0.875rem", fontWeight: "600", color: "#333", background: "#fff" }}>
                    💺 {cabinClass} ▾
                  </button>
                  {showClassMenu && (
                    <div style={{
                      position: "absolute", top: "calc(100% + 8px)", right: 0,
                      background: "#fff", borderRadius: "12px",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
                      padding: "8px", zIndex: 100, minWidth: "200px",
                    }}>
                      {CLASSES.map((c) => (
                        <div key={c.label} onClick={() => { setCabinClass(c.label); setShowClassMenu(false); }}
                          style={{
                            padding: "10px 14px", borderRadius: "8px", cursor: "pointer",
                            display: "flex", alignItems: "center", gap: "10px",
                            background: cabinClass === c.label ? "#e8f4fd" : "transparent",
                            color: cabinClass === c.label ? "#0077b6" : "#333",
                            fontWeight: cabinClass === c.label ? "700" : "500",
                            fontSize: "0.9rem",
                          }}>
                          <span>{c.icon}</span> {c.label}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 24x7 Support */}
                <span style={{ fontSize: "0.8rem", color: "#0077b6", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
                  📞 24x7 Customer Support
                </span>
              </div>
            </div>

            {/* Flight Segments */}
            <form onSubmit={handleSearch}>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {segments.map((seg, i) => (
                  <div key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                    {/* From */}
                    <div style={{ ...fieldBox, flex: 1 }}>
                      <label style={fieldLabel}>From</label>
                      <input style={fieldInput} placeholder="City or Airport"
                        value={seg.origin} onChange={(e) => updateSegment(i, "origin", e.target.value)} />
                      {seg.origin && <span style={codeTag}>{seg.origin.slice(0,3).toUpperCase()}</span>}
                    </div>

                    {/* Swap */}
                    <button type="button" onClick={() => swapSegment(i)} style={{
                      width: "34px", height: "34px", borderRadius: "50%",
                      background: "#f0f4f8", fontSize: "1rem", color: "#0077b6", flexShrink: 0,
                    }}>⇄</button>

                    {/* To */}
                    <div style={{ ...fieldBox, flex: 1 }}>
                      <label style={fieldLabel}>To</label>
                      <input style={fieldInput} placeholder="City or Airport"
                        value={seg.destination} onChange={(e) => updateSegment(i, "destination", e.target.value)} />
                      {seg.destination && <span style={codeTag}>{seg.destination.slice(0,3).toUpperCase()}</span>}
                    </div>

                    {/* Date */}
                    <div style={{ ...fieldBox, minWidth: "140px" }}>
                      <label style={fieldLabel}>Depart</label>
                      <input style={fieldInput} type="date" value={seg.date}
                        onChange={(e) => updateSegment(i, "date", e.target.value)}
                        min={new Date().toISOString().split("T")[0]} />
                    </div>

                    {/* Return date (only for Return) */}
                    {tripType === "Return" && i === 0 && (
                      <div style={{ ...fieldBox, minWidth: "140px" }}>
                        <label style={fieldLabel}>Return</label>
                        <input style={fieldInput} type="date"
                          min={seg.date || new Date().toISOString().split("T")[0]} />
                      </div>
                    )}

                    {/* Remove (multicity) */}
                    {tripType === "Multicity" && segments.length > 2 && (
                      <button type="button" onClick={() => removeSegment(i)} style={{
                        width: "28px", height: "28px", borderRadius: "50%",
                        background: "#ffebee", color: "#c62828", fontSize: "1rem", flexShrink: 0,
                      }}>✕</button>
                    )}

                    {/* Search button on last row */}
                    {i === segments.length - 1 && (
                      <button type="submit" style={{
                        padding: "14px 32px", flexShrink: 0,
                        background: "linear-gradient(135deg, #00b4d8, #0077b6)",
                        color: "#fff", borderRadius: "12px",
                        fontWeight: "700", fontSize: "1rem",
                        boxShadow: "0 4px 15px rgba(0,119,182,0.4)",
                      }}>Search</button>
                    )}
                  </div>
                ))}
              </div>

              {/* Add Flight (multicity) */}
              {tripType === "Multicity" && segments.length < 4 && (
                <button type="button" onClick={addSegment} style={{
                  marginTop: "0.75rem", padding: "8px 20px",
                  border: "1.5px dashed #00b4d8", borderRadius: "8px",
                  color: "#0077b6", fontWeight: "600", fontSize: "0.875rem",
                  background: "transparent",
                }}>+ Add Flight</button>
              )}
            </form>

            {/* Recent Searches */}
            {RECENT_SEARCHES.length > 0 && (
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "1rem", flexWrap: "wrap" }}>
                <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "#888" }}>Recent Searches:</span>
                {RECENT_SEARCHES.map((r, i) => (
                  <button key={i} style={{
                    display: "flex", alignItems: "center", gap: "6px",
                    padding: "5px 14px", borderRadius: "20px",
                    border: "1.5px solid #e0e0e0", background: "#fafafa",
                    fontSize: "0.8rem", fontWeight: "600", color: "#444",
                  }}>
                    ✈ {r.from} → {r.to}
                    <span style={{ color: "#999", fontWeight: "400" }}>• {r.date} • 👤 {r.passengers}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Ratings Bar */}
          <div style={{
            display: "flex", justifyContent: "center", gap: "3rem",
            marginTop: "1.5rem", flexWrap: "wrap",
          }}>
            {[
              { icon: "🌟", label: "Google", rating: "3.8/5" },
              { icon: "✈", label: "IATA Accredited", rating: null },
              { icon: "⭐", label: "Trustpilot", rating: "3.9/5" },
            ].map((r) => (
              <div key={r.label} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ fontSize: "1.1rem" }}>{r.icon}</span>
                {r.rating && <span style={{ color: "#fff", fontWeight: "700", fontSize: "0.875rem" }}>{r.rating}</span>}
                <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.8rem" }}>{r.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* More Offers */}
      <div style={{ background: "#fff", borderBottom: "1px solid #f0f4f8", padding: "0 1rem" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto", padding: "1rem 0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
            <h2 style={{ fontSize: "1.1rem", fontWeight: "800", color: "#1a1a2e" }}>More <span style={{ color: "#0077b6" }}>offers</span></h2>
            <button style={{ fontSize: "0.8rem", color: "#0077b6", fontWeight: "600", background: "none" }}>View all offers →</button>
          </div>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {OFFER_TABS.map((tab) => (
              <button key={tab} onClick={() => setActiveOffer(tab)} style={{
                padding: "7px 18px", borderRadius: "20px",
                fontSize: "0.85rem", fontWeight: "600",
                background: activeOffer === tab ? "#0077b6" : "#f5f7fa",
                color: activeOffer === tab ? "#fff" : "#555",
                border: "none",
              }}>{tab}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Flight Results */}
      <div style={{ maxWidth: "960px", margin: "1.5rem auto", padding: "0 1rem" }}>
        {error && (
          <div style={{ background: "#ffebee", color: "#c62828", padding: "12px 16px", borderRadius: "10px", marginBottom: "1rem" }}>
            {error}
          </div>
        )}

        {loading ? (
          <div style={emptyBox}><div style={{ fontSize: "2rem" }}>✈</div><p>Searching flights...</p></div>
        ) : searched && flights.length === 0 ? (
          <div style={emptyBox}><div style={{ fontSize: "2rem" }}>🔍</div><p>No flights found. Try a different route.</p></div>
        ) : flights.length > 0 ? (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <h2 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#1a1a2e" }}>{flights.length} flights found</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {flights.map((f) => <FlightCard key={f.id} flight={f} />)}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

const fieldBox = {
  background: "#f8fafc", border: "1.5px solid #e8edf2",
  borderRadius: "12px", padding: "10px 14px", position: "relative",
};
const fieldLabel = {
  display: "block", fontSize: "0.72rem", fontWeight: "700",
  color: "#0077b6", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "4px",
};
const fieldInput = {
  background: "transparent", border: "none",
  fontSize: "0.95rem", fontWeight: "600", color: "#1a1a2e", width: "100%",
};
const codeTag = {
  position: "absolute", top: "8px", right: "10px",
  background: "#e8f4fd", color: "#0077b6",
  fontSize: "0.7rem", fontWeight: "700",
  padding: "2px 6px", borderRadius: "4px",
};
const emptyBox = {
  background: "#fff", borderRadius: "16px", padding: "3rem",
  textAlign: "center", color: "#999",
  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "center",
};
