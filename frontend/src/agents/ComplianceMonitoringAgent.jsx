import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const CATEGORIES = [
  { id: "auto", name: "🔍 Auto-Detect Category" },
  { id: "document-completeness", name: "📄 Document Completeness" },
  { id: "identity-verification", name: "🪪 Identity Verification" },
  { id: "address-verification", name: "🏠 Address Verification" },
  { id: "application-completeness", name: "📋 Application Form Completeness" },
  { id: "eligibility-requirements", name: "🎯 Eligibility Requirements" },
  { id: "required-approvals", name: "🛡️ Required Approvals & Statutory NOCs" },
  { id: "government-service-process-compliance", name: "🏛️ Government Service Process Compliance" },
  { id: "data-privacy-and-consent-checks", name: "🔒 Data Privacy & Consent Checks" },
  { id: "deadline-or-time-limit-checks", name: "⏰ Deadline & Time-Limit Checks" },
];

const SAMPLE_CASES = [
  {
    label: "Missing Documents Case",
    category: "document-completeness",
    text: "A citizen applied for an income certificate but did not provide an identity proof and income proof.",
  },
  {
    label: "Fully Compliant Case",
    category: "application-completeness",
    text: "The application contains identity proof, address proof, income proof, and all required fields are completed.",
  },
  {
    label: "Missing Fire Safety NOC Case",
    category: "required-approvals",
    text: "An application was submitted for a commercial restaurant trade license with ID proof, address proof, and fee receipt, but without Fire Safety NOC and environmental clearance.",
  },
  {
    label: "Requires Manual Review Case",
    category: "government-service-process-compliance",
    text: "Application for special land allotment under discretionary quota subject to pending court order and manual review by District Collector.",
  },
];

const DEFAULT_CHECKLIST_ITEMS = [
  { id: "id_proof", label: "Identity Proof (Aadhaar/Passport/Voter ID)", checked: false },
  { id: "address_proof", label: "Address Proof (Utility Bill/Rent Agreement)", checked: false },
  { id: "income_proof", label: "Income Proof / Salary Certificate", checked: false },
  { id: "fee_receipt", label: "Application Fee Payment Receipt", checked: false },
  { id: "statutory_noc", label: "Statutory Clearance / Fire NOC", checked: false },
  { id: "applicant_sign", label: "Applicant Signature & Self-Declaration", checked: false },
];

export default function ComplianceMonitoringAgent() {
  const [caseDescription, setCaseDescription] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("auto");
  const [checklist, setChecklist] = useState(DEFAULT_CHECKLIST_ITEMS);
  const [showChecklist, setShowChecklist] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function handleChecklistToggle(id) {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  }

  function handleSampleSelect(sample) {
    setCaseDescription(sample.text);
    setSelectedCategory(sample.category);
    setError("");
    setResult(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    const payload = {
      text: caseDescription,
      category: selectedCategory,
      checklist: showChecklist ? checklist : [],
    };

    try {
      const res = await fetch(`${API_URL}/api/agents/complianceMonitoring`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: payload }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Compliance evaluation failed. Please try again.");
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

  function getStatusBadgeClass(status) {
    switch (status) {
      case "Compliant":
        return "status-compliant";
      case "Partially Compliant":
        return "status-partial";
      case "Non-Compliant":
        return "status-noncompliant";
      case "Requires Manual Review":
        return "status-review";
      default:
        return "status-default";
    }
  }

  function getScoreColor(score) {
    if (score >= 90) return "#059669";
    if (score >= 60) return "#d97706";
    return "#dc2626";
  }

  return (
    <div className="agent-card compliance-card">
      <div className="agent-header">
        <div className="agent-title-row">
          <span className="agent-badge-icon">⚖️</span>
          <div>
            <h2>Compliance Monitoring Agent</h2>
            <p className="subtitle">
              Verify government processes, applications, and service requests against official rules,
              regulations, and compliance requirements.
            </p>
          </div>
        </div>
      </div>

      {/* Preset Test Case Chips */}
      <div className="sample-section" style={{ marginBottom: "18px" }}>
        <span className="sample-label">⚡ Try Sample Test Cases:</span>
        <div className="preset-grid">
          {SAMPLE_CASES.map((s, idx) => (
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
        <label htmlFor="category-select" style={{ fontWeight: "600" }}>
          Select Compliance Category
        </label>
        <select
          id="category-select"
          className="input-field"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          disabled={loading}
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <label htmlFor="case-description" style={{ fontWeight: "600", marginTop: "8px" }}>
          Process or Case Description
        </label>
        <textarea
          id="case-description"
          placeholder="e.g. A citizen applied for an income certificate but did not provide an identity proof and income proof..."
          value={caseDescription}
          onChange={(e) => setCaseDescription(e.target.value)}
          maxLength={1500}
          disabled={loading}
        />
        <span className="char-count">{caseDescription.length} / 1500</span>

        {/* Optional Checklist Toggle */}
        <div className="checklist-toggle-row" style={{ margin: "8px 0" }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowChecklist(!showChecklist)}
          >
            {showChecklist ? "▼ Hide Optional Requirements Checklist" : "▶ Add Optional Requirements Checklist"}
          </button>
        </div>

        {showChecklist && (
          <div className="checkbox-list" style={{ marginTop: "6px" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "600" }}>
              Check off requirements present in this case:
            </span>
            {checklist.map((item) => (
              <label
                key={item.id}
                className={`checkbox-item${item.checked ? " checked" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => handleChecklistToggle(item.id)}
                />
                <span className="doc-name">{item.label}</span>
                <span className={`status-pill ${item.checked ? "present" : "unselected"}`}>
                  {item.checked ? "Present" : "Missing / Unverified"}
                </span>
              </label>
            ))}
          </div>
        )}

        <button
          type="submit"
          className="btn-submit"
          style={{ marginTop: "12px", width: "100%" }}
          disabled={loading || caseDescription.trim().length < 5}
        >
          {loading ? "Evaluating Compliance..." : "⚖️ Check Compliance"}
        </button>
      </form>

      {loading && (
        <div className="loading">
          <div className="spinner" />
          <span>Analyzing process details against compliance rules & standards...</span>
        </div>
      )}

      {error && <div className="error-box">⚠️ {error}</div>}

      {result && (
        <div className="result-card compliance-result">
          {/* Header Banner */}
          <div className="compliance-result-header">
            <div className="status-badge-container">
              <span className="result-header-title">Compliance Status</span>
              <span className={`compliance-badge ${getStatusBadgeClass(result.status)}`}>
                {result.status}
              </span>
            </div>
            {result.score !== undefined && (
              <div className="compliance-score-box">
                <span className="score-label">Compliance Score</span>
                <div className="score-bar-wrapper">
                  <div className="score-value" style={{ color: getScoreColor(result.score) }}>
                    {result.score}%
                  </div>
                  <div className="progress-bar-bg" style={{ width: "120px", height: "8px" }}>
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${result.score}%`,
                        backgroundColor: getScoreColor(result.score),
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="result-body" style={{ gap: "16px" }}>
            {/* Category & Human Review Row */}
            <div className="info-grid">
              <div className="info-item">
                <span className="result-label">Applicable Rule / Category</span>
                <span className="result-value" style={{ fontWeight: "700", color: "var(--primary-dark)" }}>
                  {result.applicableCategory}
                </span>
              </div>
              <div className="info-item">
                <span className="result-label">Official Review Required</span>
                <span className="result-value" style={{ fontWeight: "600" }}>
                  {result.reviewRequired}
                </span>
              </div>
            </div>

            {/* Requirements Met vs Missing */}
            <div className="info-grid">
              <div className="info-item" style={{ background: "#f0fdf4", borderColor: "#bbf7d0" }}>
                <span className="result-label" style={{ color: "#166534" }}>
                  ✅ Requirements Met ({result.requirementsMet?.length || 0})
                </span>
                <ul className="policy-list" style={{ marginTop: "4px" }}>
                  {result.requirementsMet && result.requirementsMet.length > 0 ? (
                    result.requirementsMet.map((req, i) => (
                      <li key={i} className="policy-list-item" style={{ color: "#15803d" }}>
                        <span className="bullet">✓</span> {req}
                      </li>
                    ))
                  ) : (
                    <li className="policy-list-item" style={{ color: "#6b7280" }}>None verified</li>
                  )}
                </ul>
              </div>

              <div className="info-item" style={{ background: "#fef2f2", borderColor: "#fecaca" }}>
                <span className="result-label" style={{ color: "#991b1b" }}>
                  ❌ Missing Requirements ({result.missingRequirements?.length || 0})
                </span>
                <ul className="policy-list" style={{ marginTop: "4px" }}>
                  {result.missingRequirements && result.missingRequirements.length > 0 ? (
                    result.missingRequirements.map((req, i) => (
                      <li key={i} className="policy-list-item" style={{ color: "#b91c1c" }}>
                        <span className="bullet" style={{ color: "#dc2626" }}>✗</span> {req}
                      </li>
                    ))
                  ) : (
                    <li className="policy-list-item" style={{ color: "#047857" }}>No missing requirements</li>
                  )}
                </ul>
              </div>
            </div>

            {/* Violations / Issues (if any) */}
            {result.violations && result.violations.length > 0 && (
              <div className="missing-alert-box">
                <span className="alert-title">🚨 Violations & Issues Detected:</span>
                <ul className="missing-list">
                  {result.violations.map((v, i) => (
                    <li key={i}>• {v}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Explanation */}
            <div className="explanation-box">
              <span className="result-label" style={{ color: "#1e40af" }}>Compliance Reason & Explanation</span>
              <p className="explanation-text">{result.explanation}</p>
            </div>

            {/* Recommended Action */}
            <div className="next-action-box">
              <span className="result-label" style={{ color: "#065f46" }}>Recommended Corrective Action</span>
              <p style={{ fontWeight: "600", marginTop: "4px" }}>{result.recommendedAction}</p>
            </div>

            {/* Legal Disclaimer */}
            <div className="disclaimer-box" style={{ marginTop: "8px" }}>
              <p>⚖️ <strong>Official Notice:</strong> {result.disclaimer}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
