import React from 'react'

const DatasetSummary = ({ summary }) => {
  if (!summary) return null

  return (
    <div style={{
      padding: "32px",
      background: "rgba(15, 23, 42, 0.4)",
      border: "1px solid rgba(255,255,255,0.05)",
      borderRadius: "32px",
      backdropFilter: "blur(20px)",
      boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
      marginBottom: "50px",
      animation: "scaleIn 0.8s ease-out"
    }}>
      <h3 style={{
        fontSize: "12px",
        color: "#64748b",
        textTransform: "uppercase",
        letterSpacing: "0.2em",
        marginBottom: "20px",
        fontWeight: "800"
      }}>
        Dataset Intelligent Summary
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "25px" }}>
        <div style={{ padding: "24px", background: "rgba(255,255,255,0.02)", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.02)" }}>
          <label style={{ display: "block", fontSize: "10px", color: "#475569", letterSpacing: "0.1em", marginBottom: "8px", fontWeight: "700" }}>TOTAL ORDERS</label>
          <div style={{ fontSize: "28px", fontWeight: "800", color: "#f8fafc" }}>{summary.total_orders?.toLocaleString() || "0"}</div>
          <div style={{ fontSize: "11px", color: "#10b981", marginTop: "8px", fontWeight: "600" }}>↑ 12.4% PERFORMANCE</div>
        </div>
        <div style={{ padding: "24px", background: "rgba(255,255,255,0.02)", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.02)" }}>
          <label style={{ display: "block", fontSize: "10px", color: "#475569", letterSpacing: "0.1em", marginBottom: "8px", fontWeight: "700" }}>ACTIVE RIDERS</label>
          <div style={{ fontSize: "28px", fontWeight: "800", color: "#f8fafc" }}>{summary.total_riders?.toLocaleString() || "0"}</div>
          <div style={{ fontSize: "11px", color: "#3b82f6", marginTop: "8px", fontWeight: "600" }}>AVAILABLE UNITS</div>
        </div>
        <div style={{ padding: "24px", background: "rgba(255,255,255,0.02)", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.02)" }}>
          <label style={{ display: "block", fontSize: "10px", color: "#475569", letterSpacing: "0.1em", marginBottom: "8px", fontWeight: "700" }}>DATE RANGE</label>
          <div style={{ fontSize: "16px", fontWeight: "700", color: "#cbd5e1", lineHeight: "1.4" }}>{summary.date_range || "Syncing Dataset..."}</div>
          <div style={{ fontSize: "10px", color: "#64748b", marginTop: "5px" }}>FULL HISTORICAL COVERAGE</div>
        </div>
        <div style={{ padding: "24px", background: "rgba(255,255,255,0.02)", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.02)" }}>
          <label style={{ display: "block", fontSize: "10px", color: "#475569", letterSpacing: "0.1em", marginBottom: "8px", fontWeight: "700" }}>DIMENSIONAL METRICS</label>
          <div style={{ fontSize: "28px", fontWeight: "800", color: "#6366f1" }}>{summary.metrics_count || "0"}</div>
          <div style={{ fontSize: "10px", color: "#6366f1", marginTop: "8px", fontWeight: "600" }}>QUANTIFIABLE COLUMNS</div>
        </div>
      </div>
      <style>{`
        @keyframes scaleIn {
            from { opacity: 0; transform: scale(0.98); }
            to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  )
}

export default DatasetSummary
