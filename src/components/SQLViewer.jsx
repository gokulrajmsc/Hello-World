import React, { useState } from 'react'

const SQLViewer = ({ sql }) => {
  const [isOpen, setIsOpen] = useState(false)

  if (!sql) return null

  return (
    <div style={{
      marginTop: "40px",
      background: "rgba(15, 23, 42, 0.4)",
      borderRadius: "24px",
      border: "1px solid rgba(255,255,255,0.05)",
      overflow: "hidden"
    }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "100%",
          padding: "24px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          color: "#f8fafc",
          transition: "all 0.3s ease"
        }}
      >
        <span style={{
          fontSize: "14px",
          fontWeight: "800",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "#64748b"
        }}>
          View Generated SQL Analysis
        </span>
        <span style={{ fontSize: "20px", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}>
          ⇣
        </span>
      </button>

      {isOpen && (
        <div style={{
          padding: "32px",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          background: "rgba(0, 0, 0, 0.2)",
          animation: "slideDown 0.4s ease-out"
        }}>
          <pre style={{
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            fontSize: "15px",
            lineHeight: "1.7",
            color: "#60a5fa",
            background: "transparent",
            whiteSpace: "pre-wrap",
            wordBreak: "break-all"
          }}>
            {sql}
          </pre>
        </div>
      )}

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default SQLViewer
