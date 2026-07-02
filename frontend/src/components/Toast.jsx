import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);

const ICONS = {
  error:   { icon: "✕", bg: "#c62828", bar: "#ef5350" },
  success: { icon: "✓", bg: "#2e7d32", bar: "#66bb6a" },
  info:    { icon: "ℹ", bg: "#0077b6", bar: "#00b4d8" },
  warning: { icon: "⚠", bg: "#e65100", bar: "#ffa726" },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const show = useCallback((message, type = "error", duration = 4000) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const remove = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ show }}>
      {children}

      {/* Toast container */}
      <div style={{
        position: "fixed",
        top: "80px",
        right: "24px",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "360px",
        width: "100%",
      }}>
        {toasts.map((toast) => {
          const style = ICONS[toast.type] || ICONS.error;
          return (
            <div key={toast.id} style={{
              background: "#fff",
              borderRadius: "12px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              animation: "slideIn 0.3s ease",
            }}>
              <div style={{
                display: "flex",
                alignItems: "flex-start",
                padding: "14px 16px",
                gap: "12px",
              }}>
                {/* Icon */}
                <div style={{
                  width: "28px", height: "28px", flexShrink: 0,
                  background: style.bg,
                  borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontWeight: "700", fontSize: "0.85rem",
                }}>
                  {style.icon}
                </div>

                {/* Message */}
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontWeight: "700", fontSize: "0.8rem",
                    color: style.bg, textTransform: "uppercase",
                    letterSpacing: "0.5px", marginBottom: "2px",
                  }}>
                    {toast.type.charAt(0).toUpperCase() + toast.type.slice(1)}
                  </div>
                  <div style={{ fontSize: "0.875rem", color: "#333", lineHeight: "1.4" }}>
                    {toast.message}
                  </div>
                </div>

                {/* Close */}
                <button onClick={() => remove(toast.id)} style={{
                  background: "none", color: "#aaa",
                  fontSize: "1rem", flexShrink: 0, lineHeight: 1,
                }}>✕</button>
              </div>

              {/* Progress bar */}
              <div style={{
                height: "3px",
                background: style.bar,
                animation: "shrink 4s linear forwards",
              }} />
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes shrink {
          from { width: 100%; }
          to   { width: 0%; }
        }
      `}</style>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
