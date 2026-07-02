import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api/client";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", full_name: "", phone_number: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.register(form);
      // Auto-login after register
      const { access_token } = await api.login({ email: form.email, password: form.password });
      localStorage.setItem("token", access_token);
      const user = await api.getMe();
      localStorage.setItem("user_name", user.full_name);
      navigate("/flights");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: "calc(100vh - 64px)",
      background: "linear-gradient(160deg, #0a2342 0%, #0077b6 50%, #00b4d8 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "2rem",
    }}>
      <div style={{
        background: "#fff", borderRadius: "20px",
        padding: "2.5rem", width: "100%", maxWidth: "420px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
      }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            width: "56px", height: "56px",
            background: "linear-gradient(135deg, #00b4d8, #0077b6)",
            borderRadius: "16px",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "1.5rem", margin: "0 auto 1rem",
          }}>✈</div>
          <h1 style={{ fontSize: "1.6rem", fontWeight: "800", color: "#1a1a2e" }}>Create Account</h1>
          <p style={{ color: "#888", fontSize: "0.875rem", marginTop: "4px" }}>Start booking flights today</p>
        </div>

        {error && (
          <div style={{
            background: "#ffebee", color: "#c62828",
            padding: "10px 14px", borderRadius: "10px",
            fontSize: "0.875rem", marginBottom: "1.25rem",
          }}>{error}</div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {[
            { name: "full_name", label: "Full Name", type: "text", placeholder: "John Doe" },
            { name: "email", label: "Email Address", type: "email", placeholder: "john@example.com" },
            { name: "phone_number", label: "Phone (optional)", type: "tel", placeholder: "+91 9876543210" },
            { name: "password", label: "Password", type: "password", placeholder: "Min 8 characters" },
          ].map((field) => (
            <div key={field.name}>
              <label style={{
                display: "block", fontSize: "0.8rem", fontWeight: "700",
                color: "#0077b6", textTransform: "uppercase", letterSpacing: "0.5px",
                marginBottom: "6px",
              }}>{field.label}</label>
              <input
                name={field.name}
                type={field.type}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                required={field.name !== "phone_number"}
                style={{
                  width: "100%", padding: "12px 14px",
                  border: "1.5px solid #e8edf2", borderRadius: "10px",
                  fontSize: "0.95rem", color: "#1a1a2e", background: "#f8fafc",
                }}
              />
            </div>
          ))}

          <button type="submit" disabled={loading} style={{
            padding: "13px",
            background: "linear-gradient(135deg, #00b4d8, #0077b6)",
            color: "#fff", borderRadius: "12px",
            fontSize: "1rem", fontWeight: "700",
            boxShadow: "0 4px 15px rgba(0,119,182,0.4)",
            marginTop: "0.5rem",
          }}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "1.25rem", fontSize: "0.875rem", color: "#888" }}>
          Already registered?{" "}
          <Link to="/flights" style={{ color: "#0077b6", fontWeight: "700" }}>Browse Flights</Link>
        </p>
      </div>
    </div>
  );
}
