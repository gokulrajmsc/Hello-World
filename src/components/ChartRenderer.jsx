import React from 'react'
import ReactECharts from 'echarts-for-react'

const ChartRenderer = ({ chartsData, forecastResults = [] }) => {
  if (!chartsData || chartsData.length === 0) return null

  const getChartOption = (chart) => {
    const forecast = (forecastResults || []).find(f => f.title === chart.title)
    const combinedX = [...(chart.xAxis || [])]
    const forecastY = new Array((chart.yAxis || []).length).fill('-')

    if (forecast && forecast.projections) {
      forecast.projections.forEach(p => {
        combinedX.push(p.label)
        forecastY.push(p[Object.keys(p).find(k => k !== 'is_forecast' && k !== 'label')])
      })
    }

    if (chart.type === 'heatmap') {
      const data = (chart.data || []).map((row, i) => [i, 0, parseFloat(row.volume || row.count || 0)])
      return {
        tooltip: {
          position: 'top',
          backgroundColor: '#0f172a',
          borderColor: '#1e293b',
          textStyle: { color: '#f8fafc' }
        },
        grid: { height: '50%', top: '10%', left: '10%' },
        xAxis: { type: 'category', data: chart.xAxis, splitArea: { show: true }, axisLabel: { color: '#94a3b8' } },
        yAxis: { type: 'category', data: ['Density'], splitArea: { show: true }, axisLabel: { color: '#94a3b8' } },
        visualMap: {
          min: 0,
          max: 1000,
          calculable: true,
          orient: 'horizontal',
          left: 'center',
          bottom: '15%',
          inRange: { color: ['#1e293b', '#3b82f6', '#f43f5e'] },
          textStyle: { color: '#94a3b8' }
        },
        series: [{ name: 'Hotspot', type: 'heatmap', data: data, label: { show: true }, emphasis: { itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0, 0, 0, 0.5)' } } }]
      }
    }

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#0f172a',
        borderColor: '#334155',
        textStyle: { color: '#f8fafc' },
        padding: 10,
        borderRadius: 8,
        borderWidth: 1
      },
      legend: {
        show: true,
        textStyle: { color: '#94a3b8' },
        top: '5%'
      },
      grid: {
        left: '5%',
        right: '5%',
        bottom: '15%',
        top: '20%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: combinedX,
        axisLabel: { color: '#94a3b8', fontSize: 11, interval: 0, rotate: 30 },
        axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
        splitLine: { show: false }
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)', type: 'dashed' } },
        axisLabel: { color: '#94a3b8' },
        axisLine: { show: false }
      },
      series: [
        {
          name: 'Historical Data',
          data: chart.yAxis,
          type: chart.type === 'pie' ? 'pie' : (chart.type === 'line' ? 'line' : 'bar'),
          smooth: true,
          areaStyle: chart.type === 'line' ? {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [{ offset: 0, color: 'rgba(59, 130, 246, 0.5)' }, { offset: 1, color: 'rgba(59, 130, 246, 0)' }]
            }
          } : null,
          lineStyle: chart.type === 'line' ? { width: 4, color: '#3b82f6' } : undefined,
          itemStyle: {
            color: (chart.type !== 'pie' && chart.type !== 'line') ? {
              type: 'linear',
              x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [{ offset: 0, color: '#3b82f6' }, { offset: 1, color: '#6366f1' }]
            } : '#3b82f6',
            borderRadius: (chart.type !== 'pie' && chart.type !== 'line') ? [6, 6, 0, 0] : 0
          },
          radius: chart.type === 'pie' ? ['40%', '70%'] : null,
          animationDuration: 2000,
          animationEasing: 'cubicOut'
        },
        forecast ? {
          name: 'AI Future Insights',
          data: forecastY,
          type: 'line',
          smooth: true,
          lineStyle: { type: 'dashed', width: 3, color: '#f472b6' },
          itemStyle: { color: '#f472b6' },
          animationDuration: 2500,
          animationEasing: 'cubicOut'
        } : null
      ].filter(Boolean)
    }
  }

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
      gap: "30px",
      margin: "40px 0"
    }}>
      {chartsData.map((chart, idx) => {
        if (chart.type === 'table') {
          return (
            <div key={idx} style={{
              background: "rgba(30, 41, 59, 0.4)",
              padding: "36px",
              borderRadius: "32px",
              border: "1px solid rgba(255,255,255,0.05)",
              backdropFilter: "blur(20px)",
              transition: "all 0.4s ease-out",
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
              transform: "translateY(0)"
            }} className="chart-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
                <div>
                  <h3 style={{ fontSize: "12px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: "8px", fontWeight: "800" }}>DYNAMIC ANALYSIS</h3>
                  <h4 style={{ fontSize: "18px", fontWeight: "700", color: "#f8fafc" }}>{chart.title || "Data Table"}</h4>
                </div>
                <span style={{
                  fontSize: "11px",
                  background: "rgba(59, 130, 246, 0.1)",
                  color: "#60a5fa",
                  padding: "6px 14px",
                  borderRadius: "100px",
                  fontWeight: "700",
                  border: "1px solid rgba(59, 130, 246, 0.2)",
                  textTransform: "uppercase"
                }}>
                  TABLE
                </span>
              </div>
              <div style={{ overflowX: 'auto', maxHeight: '400px' }}>
                <table style={{ width: '100%', color: '#f8fafc', borderCollapse: 'collapse', fontSize: '14px' }}>
                  <thead>
                    <tr>
                      {chart.data && chart.data.length > 0 && Object.keys(chart.data[0]).map(k => (
                        <th key={k} style={{ textAlign: 'left', padding: '12px', borderBottom: '2px solid #334155', color: '#94a3b8', textTransform: 'uppercase', fontSize: '12px' }}>{k}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {chart.data && chart.data.map((row, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #1e293b' }}>
                        {Object.values(row).map((val, j) => (
                          <td key={j} style={{ padding: '12px' }}>{val}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )
        }

        if (chart.type === 'kpi') {
          return (
            <div key={idx} style={{
              background: "rgba(30, 41, 59, 0.4)",
              padding: "36px",
              borderRadius: "32px",
              border: "1px solid rgba(255,255,255,0.05)",
              backdropFilter: "blur(20px)",
              transition: "all 0.4s ease-out",
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
              display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center"
            }} className="chart-card">
              <span style={{ fontSize: "11px", background: "rgba(59, 130, 246, 0.1)", color: "#60a5fa", padding: "6px 14px", borderRadius: "100px", fontWeight: "700", border: "1px solid rgba(59, 130, 246, 0.2)", textTransform: "uppercase", marginBottom: "20px" }}>KPI</span>
              <h4 style={{ fontSize: "18px", color: "#94a3b8", marginBottom: "10px" }}>{chart.title}</h4>
              <h2 style={{ fontSize: "48px", fontWeight: "900", color: "#f8fafc" }}>
                {chart.data && chart.data[0] ? chart.data[0][chart.yAxis] || chart.data[0][chart.y_axis] || Object.values(chart.data[0])[1] || Object.values(chart.data[0])[0] : 0}
              </h2>
            </div>
          )
        }

        return (
          <div key={idx} style={{
            background: "rgba(30, 41, 59, 0.4)",
            padding: "36px",
            borderRadius: "32px",
            border: "1px solid rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            transition: "all 0.4s ease-out",
            boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
            transform: "translateY(0)"
          }} className="chart-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
              <div>
                <h3 style={{ fontSize: "12px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: "8px", fontWeight: "800" }}>DYNAMIC ANALYSIS</h3>
                <h4 style={{ fontSize: "18px", fontWeight: "700", color: "#f8fafc" }}>{chart.title || "Intelligence Output"}</h4>
              </div>
              <span style={{
                fontSize: "11px",
                background: "rgba(59, 130, 246, 0.1)",
                color: "#60a5fa",
                padding: "6px 14px",
                borderRadius: "100px",
                fontWeight: "700",
                border: "1px solid rgba(59, 130, 246, 0.2)",
                textTransform: "uppercase"
              }}>
                {chart.type || 'bar'}
              </span>
            </div>
            <ReactECharts option={getChartOption(chart)} style={{ height: "400px" }} />
          </div>
        )
      })}
    </div>
  )
}

export default ChartRenderer