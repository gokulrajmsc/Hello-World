import React from 'react'

const DataQualityAlert = ({ anomalies, skippedCount }) => {
  const hasAnomalies = anomalies && anomalies.length > 0
  const hasSkipped = skippedCount > 0

  if (!hasAnomalies && !hasSkipped) return null

  return (
    <div style={{
      marginBottom: "40px",
      padding: "24px",
      background: "rgba(244, 63, 94, 0.08)",
      border: "1px solid rgba(244, 63, 94, 0.3)",
      borderRadius: "24px",
      backdropFilter: "blur(12px)",
      boxShadow: "0 8px 32px rgba(244, 63, 94, 0.1)",
      animation: "fadeIn 0.5s ease-out"
    }}>
      {hasAnomalies && (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <div style={{
              width: "12px",
              height: "12px",
              background: "#60a5fa",
              borderRadius: "50%",
              boxShadow: "0 0 12px #60a5fa"
            }}></div>
            <h4 style={{
              color: "#60a5fa",
              fontSize: "14px",
              fontWeight: "800",
              letterSpacing: "0.1em",
              textTransform: "uppercase"
            }}>
              Statistical Insights Detected
            </h4>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "30px" }}>
            {anomalies.map((a, i) => (
              <div key={i} style={{
                fontSize: "15px",
                color: "#93c5fd",
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                lineHeight: "1.5"
              }}>
                <span style={{ color: "#60a5fa", fontWeight: "bold" }}>●</span>
                {a}
              </div>
            ))}
          </div>
        </>
      )}

      {hasSkipped && (
        <div style={{
          padding: "16px 24px",
          background: "rgba(245, 158, 11, 0.1)",
          borderLeft: "4px solid #f59e0b",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          gap: "16px"
        }}>
          <div style={{ fontSize: "24px" }}>⚠</div>
          <div style={{ flex: 1 }}>
            <h5 style={{ color: "#fbbf24", fontWeight: "800", margin: 0, fontSize: "14px", textTransform: "uppercase" }}>High-Value Data Intelligence Filter</h5>
            <p style={{ color: "#fcd34d", margin: "4px 0 0", fontSize: "15px", fontWeight: "500" }}>
              {skippedCount} segments were automatically filtered because they contained zero values or lacked analytical variation.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default DataQualityAlert
