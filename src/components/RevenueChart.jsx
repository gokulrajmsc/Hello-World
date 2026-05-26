import React, { useState } from "react"
import axios from "axios"
import DatasetSummary from "./DatasetSummary"
import DataQualityAlert from "./DataQualityAlert"
import ChartRenderer from "./ChartRenderer"
import AIDecision from "./AIDecision"
import AIInsights from "./AIInsights"
import SQLViewer from "./SQLViewer"

export default function AnalyticsDashboard() {
  const [question, setQuestion] = useState("")
  const [loading, setLoading] = useState(false)
  
  // Data State
  const [chartsData, setChartsData] = useState([])
  const [forecastResults, setForecastResults] = useState([])
  const [anomalies, setAnomalies] = useState([])
  const [skippedCount, setSkippedCount] = useState(0)
  const [insights, setInsights] = useState([])
  const [datasetSummary, setDatasetSummary] = useState(null)
  const [generatedSql, setGeneratedSql] = useState("")
  const [decision, setDecision] = useState(null)
  const [errorMessage, setErrorMessage] = useState("")

  const normalizeChart = (c) => {
    const type = (c.type || "bar").toLowerCase()
    const data = Array.isArray(c.data) ? c.data : []
    let xField = c.x_axis || c.xAxis
    let yField = c.y_axis || c.yAxis
    
    let xAxis = []
    let yAxis = []
    
    if (xField && data.length > 0) {
      xAxis = data.map(r => String(r[xField] ?? ""))
      yAxis = data.map(r => {
        const v = parseFloat(r[yField])
        return isNaN(v) ? 0 : v
      })
    }
    
    return { ...c, type, xAxis, yAxis, data }
  }

  const handleQuery = async () => {
    if (!question.trim()) return
    
    setLoading(true)
    setErrorMessage("")
    
    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", { message: question })
      const data = res.data
      
      setChartsData((data.charts || []).map(normalizeChart))
      setForecastResults(data.forecast_results || [])
      setAnomalies(data.data_quality?.warnings || [])
      setSkippedCount(data.decision?.charts_skipped || 0)
      setInsights(data.insights || [])
      setDatasetSummary(data.dataset_summary || null)
      setGeneratedSql(data.generated_sql || "")
      
      // Update Decision Reason
      const decisionObj = data.decision || data.ai_decision || {
        intent: data.intent || "Intelligence Hub",
        charts_generated: (data.charts || []).length,
        reason: data.reason || "Pattern recognition on historical data vectors"
      }
      setDecision(decisionObj)

      // Check for specific AI Pipeline errors
      const pipelineError = data.data_quality?.error
      if (pipelineError === "NO_DATA_AVAILABLE") {
        setErrorMessage("No matching data found for this specific query period or category.")
      } else if (pipelineError === "NO_MEANINGFUL_DATA") {
        setErrorMessage("The request returned entries with zero values, which cannot be visualized meaningfully.")
      }

    } catch (err) {
      console.error(err)
      setErrorMessage("AI Engine connection failed. Please check the backend status.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ 
      display: "flex", 
      minHeight: "100vh", 
      width: "100vw", 
      background: "radial-gradient(circle at 50% 10%, #0f172a, #020617)", 
      color: "#f8fafc", 
      fontFamily: "'Outfit', sans-serif" 
    }}>
      {/* Sidebar - Control Hub */}
      <div style={{ 
        width: "320px", 
        background: "rgba(15, 23, 42, 0.8)", 
        backdropFilter: "blur(30px)", 
        borderRight: "1px solid rgba(255,255,255,0.08)", 
        padding: "50px 30px", 
        display: "flex", 
        flexDirection: "column", 
        gap: "30px",
        position: "sticky",
        top: 0,
        height: "100vh"
      }}>
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "15px", 
          marginBottom: "30px",
          padding: "10px"
        }}>
            <div style={{ 
              width: "40px", 
              height: "40px", 
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6, #f43f5e)", 
              borderRadius: "12px",
              boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)"
            }}></div>
            <div>
              <h2 style={{ fontSize: "24px", fontWeight: "800", letterSpacing: "-0.02em", color: "#f8fafc" }}>
                NEUX <span style={{ color: "#64748b", fontWeight: "400" }}>v3</span>
              </h2>
              <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "0.2em", fontWeight: "800" }}>QUANTUM ENGINE</div>
            </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className="sidebar-link active">Dashboard</div>
            <div className="sidebar-link">Advanced Forecast</div>
            <div className="sidebar-link">Neural Insights</div>
            <div className="sidebar-link">Data Governance</div>
        </div>

        <div style={{ marginTop: "auto", padding: "20px", background: "rgba(255,255,255,0.03)", borderRadius: "18px", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "11px", color: "#475569", marginBottom: "12px", letterSpacing: "0.1em", fontWeight: "700" }}>SYSTEM STATUS</div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: "#10b981", fontWeight: "600" }}>
                <span className="status-pulse"></span>
                CORE OPERATIONAL
            </div>
            <div style={{ marginTop: "12px", fontSize: "12px", color: "#64748b" }}>Latancy: 12ms</div>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, padding: "60px", overflowY: "auto", height: "100vh" }}>
        <header style={{ marginBottom: "60px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
                <h1 style={{ fontSize: "42px", fontWeight: "900", marginBottom: "12px", color: "#fff", letterSpacing: "-0.04em" }}>
                  Intelligent <span style={{ background: "linear-gradient(to right, #3b82f6, #f43f5e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Analytics Engine</span>
                </h1>
                <p style={{ color: "#64748b", fontSize: "18px", fontWeight: "500" }}>Powered by High-Density Neural Models & Real-time Delivery Data.</p>
            </div>
            <div style={{ color: "#475569", fontSize: "14px", textAlign: "right", fontWeight: "600" }}>
                VERSION 3.0.4<br/>
                PATCH #928
            </div>
        </header>

        {/* Search / Command Bar */}
        <div style={{ position: "relative", marginBottom: "70px", maxWidth: "1100px" }}>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Search patterns, forecast trends, or ask a question..."
            onKeyPress={(e) => e.key === 'Enter' && handleQuery()}
            style={{ 
              width: "100%", 
              padding: "26px 40px", 
              background: "rgba(15, 23, 42, 0.4)", 
              border: "1px solid rgba(59, 130, 246, 0.2)", 
              borderRadius: "28px", 
              color: "#fff", 
              fontSize: "20px", 
              outline: "none", 
              backdropFilter: "blur(20px)", 
              boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
              transition: "border-color 0.3s ease",
              fontFamily: 'inherit'
            }}
          />
          <button 
            onClick={handleQuery} 
            disabled={loading}
            style={{ 
              position: "absolute", 
              right: "12px", 
              top: "12px", 
              bottom: "12px", 
              padding: "0 40px", 
              background: loading ? "#1e293b" : "linear-gradient(135deg, #3b82f6, #6366f1)", 
              color: "#fff", 
              border: "none", 
              borderRadius: "20px", 
              cursor: loading ? "wait" : "pointer", 
              fontWeight: "800", 
              letterSpacing: "0.05em",
              fontSize: "14px",
              boxShadow: loading ? "none" : "0 10px 20px rgba(59, 130, 246, 0.3)",
              transition: "all 0.3s ease"
            }}
          >
            {loading ? (
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className="spinner"></span> ANALYZING...
              </div>
            ) : "EXECUTE COMMAND"}
          </button>
        </div>

        {errorMessage && (
            <div style={{ marginBottom: "30px", padding: "20px", background: "rgba(244, 63, 94, 0.1)", border: "1px solid #f43f5e", borderRadius: "16px", color: "#f43f5e", fontWeight: "700" }}>
                {errorMessage}
            </div>
        )}

        {/* Structured Dashboard Sections */}
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          
          {/* 1. Dataset Summary */}
          <DatasetSummary summary={datasetSummary} />

          {/* 2. Data Quality Alert */}
          <DataQualityAlert anomalies={anomalies} skippedCount={skippedCount} />

          {/* 3. Charts Section */}
          <ChartRenderer chartsData={chartsData} forecastResults={forecastResults} />

          {/* 4. AI Decision Section */}
          <AIDecision decision={decision} />

          {/* 5. AI Insights Section */}
          <AIInsights insights={insights} />

          {/* 6. SQL Viewer Section */}
          <SQLViewer sql={generatedSql} />

        </div>
      </div>

      <style>{`
        .sidebar-link {
          padding: 14px 20px;
          border-radius: 12px;
          color: #64748b;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 1px solid transparent;
        }
        .sidebar-link.active {
          color: #fff;
          background: rgba(59, 130, 246, 0.1);
          border-color: rgba(59, 130, 246, 0.2);
        }
        .status-pulse {
          width: 10px;
          height: 10px;
          background: #10b981;
          border-radius: 50%;
          box-shadow: 0 0 10px #10b981;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }
        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: rgba(0,0,0,0.1); }
        ::-webkit-scrollbar-thumb { background: rgba(59, 130, 246, 0.2); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(59, 130, 246, 0.3); }
      `}</style>
    </div>
  )
}