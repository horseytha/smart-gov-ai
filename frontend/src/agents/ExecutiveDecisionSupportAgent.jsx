import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const SAMPLE_DATASETS = [
  {
    label: "District Complaint Statistics",
    text: "In the last 3 months, our district received 1,000 road complaints, 700 water complaints, and 300 electricity complaints. Road complaints increased by 30%, while water complaints decreased by 10%.",
  },
  {
    label: "Department Processing Times (SLA)",
    text: "Transport Department average license processing time increased to 28 days (+25% SLA breach). Revenue Department certificates take 14 days (+5%). Health permits take 5 days (-15% faster).",
  },
  {
    label: "Citizen Satisfaction Metrics",
    text: "Annual citizen feedback survey: Online e-Governance portal satisfaction rate is 88% (+8%), while in-person municipal counter satisfaction dropped to 54% (-6%) due to long queue wait times.",
  },
  {
    label: "CSV Tabular Governance Data",
    text: "Department,Complaints,Change,ResolutionTime\nRoads,1000,+30%,21d\nWater,700,-10%,7d\nElectricity,300,0%,3d\nSanitation,450,+15%,12d",
  },
];

export default function ExecutiveDecisionSupportAgent() {
  const [dataInput, setDataInput] = useState("");
  const [inputFormat, setInputFormat] = useState("text"); // 'text' | 'csv'
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function handleSampleSelect(sample) {
    setDataInput(sample.text);
    setError("");
    setResult(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/agents/executiveDecisionSupport`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: { text: dataInput, format: inputFormat } }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Decision support evaluation failed. Please try again.");
      }

      setResult(data.result);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to backend server. Make sure the server is running on port 5000."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  function getTrendDirectionIcon(dir) {
    if (dir === "up") return "📈 ↑";
    if (dir === "down") return "📉 ↓";
    return "➡️ =";
  }

  function getTrendBadgeClass(dir, status) {
    if (status === "High Concern" || status === "SLA Breach") return "trend-badge-danger";
    if (status === "Improving" || status === "Optimal" || status === "Excellent") return "trend-badge-success";
    if (status === "Needs Attention") return "trend-badge-warning";
    return "trend-badge-info";
  }

  return (
    <div className="agent-card decision-card">
      <div className="agent-header">
        <div className="agent-title-row">
          <span className="agent-badge-icon">📊</span>
          <div>
            <h2>Executive Decision Support Agent</h2>
            <p className="subtitle">
              Analyze governance data, complaint statistics, department performance metrics, and service usage
              to generate data-driven insights for administrators and decision-makers.
            </p>
          </div>
        </div>
      </div>

      {/* Preset Sample Datasets */}
      <div className="sample-section" style={{ marginBottom: "18px" }}>
        <span className="sample-label">⚡ Load Sample Governance Datasets:</span>
        <div className="preset-grid">
          {SAMPLE_DATASETS.map((s, idx) => (
            <button
              key={idx}
              type="button"
              className="preset-chip"
              onClick={() => handleSampleSelect(s)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-group">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <label htmlFor="data-input" style={{ fontWeight: "600" }}>
            Governance Data or Decision Scenario
          </label>
          <div style={{ display: "flex", gap: "6px" }}>
            <button
              type="button"
              className={`preset-chip ${inputFormat === "text" ? "active" : ""}`}
              onClick={() => setInputFormat("text")}
              style={{ fontSize: "0.78rem", padding: "4px 10px" }}
            >
              Plain Text
            </button>
            <button
              type="button"
              className={`preset-chip ${inputFormat === "csv" ? "active" : ""}`}
              onClick={() => setInputFormat("csv")}
              style={{ fontSize: "0.78rem", padding: "4px 10px" }}
            >
              CSV / Table
            </button>
          </div>
        </div>

        <textarea
          id="data-input"
          placeholder={
            inputFormat === "csv"
              ? "Department,Complaints,Change\nRoads,1000,+30%\nWater,700,-10%\nElectricity,300,0%"
              : "e.g. In the last 3 months, our district received 1,000 road complaints, 700 water complaints, and 300 electricity complaints. Road complaints increased by 30%, while water complaints decreased by 10%..."
          }
          value={dataInput}
          onChange={(e) => setDataInput(e.target.value)}
          maxLength={2000}
          disabled={loading}
          style={{ fontFamily: inputFormat === "csv" ? "monospace" : "inherit" }}
        />
        <span className="char-count">{dataInput.length} / 2000</span>

        <button
          type="submit"
          className="btn-submit"
          style={{ marginTop: "8px", width: "100%" }}
          disabled={loading || dataInput.trim().length < 5}
        >
          {loading ? "Analyzing Governance Data..." : "📊 Analyze Data & Generate Decision Support"}
        </button>
      </form>

      {loading && (
        <div className="loading">
          <div className="spinner" />
          <span>Processing governance metrics, extracting trends, and computing decision insights...</span>
        </div>
      )}

      {error && <div className="error-box">⚠️ {error}</div>}

      {result && (
        <div className="result-card decision-result">
          {/* Top KPI Cards Row */}
          <div className="kpi-grid">
            <div className="kpi-card">
              <span className="kpi-icon">📈</span>
              <div className="kpi-text">
                <span className="kpi-value">{result.trendAnalysis?.length || 0} Sectors</span>
                <span className="kpi-label">Metrics Analyzed</span>
              </div>
            </div>
            <div className="kpi-card kpi-card-highlight">
              <span className="kpi-icon">🎯</span>
              <div className="kpi-text">
                <span className="kpi-value">{result.priorityAreas?.[0] || "Infrastructure"}</span>
                <span className="kpi-label">Top Priority Area</span>
              </div>
            </div>
            <div className="kpi-card">
              <span className="kpi-icon">🚨</span>
              <div className="kpi-text">
                <span className="kpi-value">{result.risks?.length || 0} Identified</span>
                <span className="kpi-label">Operational Risks</span>
              </div>
            </div>
            <div className="kpi-card">
              <span className="kpi-icon">💡</span>
              <div className="kpi-text">
                <span className="kpi-value">{result.recommendedActions?.length || 0} Actions</span>
                <span className="kpi-label">Recommended Interventions</span>
              </div>
            </div>
          </div>

          <div className="result-body" style={{ gap: "20px" }}>
            {/* Executive Summary */}
            <div className="executive-summary-banner">
              <span className="result-label" style={{ color: "#0f3460", fontSize: "0.82rem" }}>
                🏛 Executive Summary
              </span>
              <p className="summary-text">{result.executiveSummary}</p>
            </div>

            {/* Key Findings */}
            <div className="info-item" style={{ background: "#ffffff" }}>
              <span className="result-label" style={{ color: "var(--primary-dark)" }}>
                🔍 Key Findings
              </span>
              <ul className="policy-list" style={{ marginTop: "6px" }}>
                {result.keyFindings?.map((finding, idx) => (
                  <li key={idx} className="policy-list-item">
                    <span className="bullet">📌</span> {finding}
                  </li>
                ))}
              </ul>
            </div>

            {/* Trend Analysis & Comparative Bar Visualizer */}
            {result.trendAnalysis && result.trendAnalysis.length > 0 && (
              <div className="info-item" style={{ background: "#f8fafc" }}>
                <span className="result-label" style={{ color: "var(--primary-dark)" }}>
                  📊 Trend Analysis & Sector Comparison
                </span>
                <div className="trend-table" style={{ marginTop: "10px" }}>
                  {result.trendAnalysis.map((item, idx) => (
                    <div key={idx} className="trend-row">
                      <div className="trend-info">
                        <span className="trend-category">{item.category}</span>
                        <span className="trend-val">{item.value}</span>
                      </div>
                      <div className="trend-bar-wrapper">
                        <span className={`trend-badge ${getTrendBadgeClass(item.direction, item.status)}`}>
                          {getTrendDirectionIcon(item.direction)} {item.change} ({item.status})
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Priority Areas vs Risks Grid */}
            <div className="info-grid">
              <div className="info-item" style={{ background: "#fffbeb", borderColor: "#fde68a" }}>
                <span className="result-label" style={{ color: "#92400e" }}>
                  🎯 Priority Areas Requiring Attention
                </span>
                <ul className="policy-list" style={{ marginTop: "6px" }}>
                  {result.priorityAreas?.map((p, idx) => (
                    <li key={idx} className="policy-list-item" style={{ color: "#78350f" }}>
                      <span className="bullet" style={{ color: "#d97706" }}>⚡</span> {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="info-item" style={{ background: "#fef2f2", borderColor: "#fecaca" }}>
                <span className="result-label" style={{ color: "#991b1b" }}>
                  ⚠️ Potential Risks & Impact Concerns
                </span>
                <ul className="policy-list" style={{ marginTop: "6px" }}>
                  {result.risks?.map((r, idx) => (
                    <li key={idx} className="policy-list-item" style={{ color: "#991b1b" }}>
                      <span className="bullet" style={{ color: "#dc2626" }}>🚨</span> {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Recommended Actions vs Expected Impact Grid */}
            <div className="info-grid">
              <div className="info-item" style={{ background: "#ecfdf5", borderColor: "#a7f3d0" }}>
                <span className="result-label" style={{ color: "#065f46" }}>
                  🛠 Recommended Actions & Interventions
                </span>
                <ul className="policy-list" style={{ marginTop: "6px" }}>
                  {result.recommendedActions?.map((act, idx) => (
                    <li key={idx} className="policy-list-item" style={{ color: "#047857" }}>
                      <span className="bullet">✓</span> {act}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="info-item" style={{ background: "#f0f9ff", borderColor: "#bae6fd" }}>
                <span className="result-label" style={{ color: "#0369a1" }}>
                  🚀 Expected Administrative Impact
                </span>
                <ul className="policy-list" style={{ marginTop: "6px" }}>
                  {result.expectedImpact?.map((imp, idx) => (
                    <li key={idx} className="policy-list-item" style={{ color: "#0c4a6e" }}>
                      <span className="bullet" style={{ color: "#0284c7" }}>📈</span> {imp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Strategic Decision Support Insight Box */}
            <div className="explanation-box" style={{ background: "#eff6ff", borderColor: "#bfdbfe" }}>
              <span className="result-label" style={{ color: "#1e40af" }}>💡 Decision Support Strategic Insight</span>
              <p className="explanation-text" style={{ fontWeight: "600", fontSize: "0.95rem" }}>
                {result.decisionSupportInsight}
              </p>
            </div>

            {/* Human Review Required Alert */}
            <div className="missing-alert-box" style={{ background: "#fef3c7", borderColor: "#fde68a" }}>
              <span className="alert-title" style={{ color: "#92400e" }}>
                👤 Human Decision Authorization Required:
              </span>
              <p style={{ fontSize: "0.88rem", color: "#78350f", fontWeight: "600" }}>
                {result.humanReviewRequired}
              </p>
            </div>

            {/* Statutory Advisory Disclaimer */}
            <div className="disclaimer-box">
              <p>⚖️ <strong>Official Notice:</strong> {result.disclaimer}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
