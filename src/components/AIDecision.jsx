import React from 'react'

const AIDecision = ({ decision }) => {
  if (!decision) return null

  const suggestions = decision.suggestions || []

  return (
    <div style={{
      marginBottom: "50px",
      padding: "40px",
      background: "rgba(15, 23, 42, 0.6)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "32px",
      backdropFilter: "blur(40px)",
      boxShadow: "0 25px 60px rgba(0,0,0,0.4)",
      animation: "slideInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
    }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
        <h3 style={{
          fontSize: "14px",
          color: "#94a3b8",
          textTransform: "uppercase",
          letterSpacing: "0.2em",
          fontWeight: "900"
        }}>
          QUANTUM ANALYTICS AUDIT
        </h3>
        <div style={{ fontSize: "11px", color: "#475569", fontWeight: "800" }}>STAMP: {new Date().toLocaleTimeString()}</div>
      </header>

      {/* Metrics Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px", marginBottom: "32px" }}>
        <div style={{ padding: "20px", background: "rgba(59, 130, 246, 0.03)", borderRadius: "20px", border: "1px solid rgba(59, 130, 246, 0.1)" }}>
          <label style={{ display: "block", fontSize: "10px", color: "#3b82f6", letterSpacing: "0.1em", marginBottom: "8px", fontWeight: "800" }}>INTENT</label>
          <div style={{ fontSize: "16px", fontWeight: "800", color: "#f8fafc" }}>{decision.intent || "Not Provided"}</div>
        </div>
        <div style={{ padding: "20px", background: "rgba(16, 185, 129, 0.03)", borderRadius: "20px", border: "1px solid rgba(16, 185, 129, 0.1)" }}>
          <label style={{ display: "block", fontSize: "10px", color: "#10b981", letterSpacing: "0.1em", marginBottom: "8px", fontWeight: "800" }}>GENERATED</label>
          <div style={{ fontSize: "16px", fontWeight: "800", color: "#f8fafc" }}>{decision.charts_generated || 0} UNITS</div>
        </div>
        <div style={{ padding: "20px", background: "rgba(244, 63, 94, 0.03)", borderRadius: "20px", border: "1px solid rgba(244, 63, 94, 0.1)" }}>
          <label style={{ display: "block", fontSize: "10px", color: "#f43f5e", letterSpacing: "0.1em", marginBottom: "8px", fontWeight: "800" }}>SKIPPED</label>
          <div style={{ fontSize: "16px", fontWeight: "800", color: "#f8fafc" }}>{decision.charts_skipped || 0} UNITS</div>
        </div>
        <div style={{ padding: "20px", background: "rgba(245, 158, 11, 0.03)", borderRadius: "20px", border: "1px solid rgba(245, 158, 11, 0.1)" }}>
            <label style={{ display: "block", fontSize: "10px", color: "#f59e0b", letterSpacing: "0.1em", marginBottom: "8px", fontWeight: "800" }}>RECOGNITION</label>
            <div style={{ fontSize: "16px", fontWeight: "800", color: "#f8fafc" }}>{decision.charts_skipped > 0 ? "FILTERED" : "OPTIMAL"}</div>
        </div>
      </div>

      <div style={{ background: "rgba(255,255,255,0.02)", padding: "24px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.04)" }}>
        <h4 style={{ fontSize: "12px", color: "#64748b", fontWeight: "800", marginBottom: "12px", textTransform: "uppercase", letterSpacing: "0.1em" }}>CORE REASONING</h4>
        <p style={{ fontSize: "16px", fontWeight: "500", color: "#cbd5e1", lineHeight: "1.6", margin: 0 }}>
            {decision.reason || "The system optimized current vectors for maximum analytical clarity."}
        </p>
      </div>

      {suggestions.length > 0 && (
        <div style={{ marginTop: "32px" }}>
            <h4 style={{ fontSize: "12px", color: "#3b82f6", fontWeight: "900", marginBottom: "15px", textTransform: "uppercase", letterSpacing: "0.15em" }}>Suggested Actionable Paths</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                {suggestions.map((s, i) => (
                    <button 
                        key={i} 
                        style={{ 
                            padding: "10px 20px", 
                            background: "rgba(59, 130, 246, 0.1)", 
                            border: "1px solid rgba(59, 130, 246, 0.2)", 
                            borderRadius: "14px", 
                            color: "#60a5fa", 
                            fontSize: "14px", 
                            fontWeight: "700",
                            cursor: "pointer",
                            transition: "all 0.3s ease"
                        }}
                        onMouseOver={(e) => { e.target.style.background = "rgba(59, 130, 246, 0.2)"; e.target.style.transform = "translateY(-2px)" }}
                        onMouseOut={(e) => { e.target.style.background = "rgba(59, 130, 246, 0.1)"; e.target.style.transform = "translateY(0)" }}
                    >
                        {s}
                    </button>
                ))}
            </div>
        </div>
      )}
    </div>
  )
}

export default AIDecision
