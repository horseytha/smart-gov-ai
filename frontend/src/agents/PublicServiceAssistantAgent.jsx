import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const SAMPLE_SERVICES = [
  "I want to apply for a driving licence.",
  "I need a birth certificate.",
  "Where can I apply for an income certificate?",
  "How do I update my address on Aadhaar?",
  "How do I apply for a new passport?"
];

export default function PublicServiceAssistantAgent() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    if (e) e.preventDefault();
    if (!query.trim() || query.trim().length < 3) return;

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/agents/publicServiceAssistant`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: query }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setResult(data.result);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to backend server. Make sure port 5000 is running."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSelectSample(sampleText) {
    setQuery(sampleText);
  }

  return (
    <div className="agent-card">
      <h2>Public Service Assistant Agent</h2>
      <p className="subtitle">
        Find the correct government service, responsible department, required documents, and step-by-step application process for any public service.
      </p>

      {/* Sample Service Chips */}
      <div className="sample-section">
        <span className="sample-label">💡 Try Asking:</span>
        <div className="sample-chips">
          {SAMPLE_SERVICES.map((s, idx) => (
            <button
              key={idx}
              type="button"
              className="sample-chip"
              onClick={() => handleSelectSample(s)}
            >
              "{s}"
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-group" style={{ marginTop: "16px" }}>
        <label htmlFor="service-query">Describe the Government Service You Need</label>
        <textarea
          id="service-query"
          placeholder="e.g. I want to apply for a driving licence..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          maxLength={1000}
          disabled={loading}
        />
        <span className="char-count">{query.length} / 1000</span>
        <button
          type="submit"
          className="btn-submit"
          disabled={loading || query.trim().length < 3}
        >
          {loading ? "Identifying Service..." : "Find Service"}
        </button>
      </form>

      {loading && (
        <div className="loading">
          <div className="spinner" />
          <span>Identifying government service and step-by-step process...</span>
        </div>
      )}

      {error && <div className="error-box">⚠ {error}</div>}

      {/* Structured Service Guidance Output */}
      {result && (
        <div className="result-card">
          <div className="result-header">
            <span className="policy-badge-category">{result.serviceType || "Government Service"}</span>
            <span className="policy-title-text">🏛 {result.service}</span>
          </div>

          <div className="result-body">
            {/* Department */}
            <div className="result-row">
              <span className="result-label">Responsible Department / Authority</span>
              <div className="dept-box">
                🏢 <strong>{result.department}</strong>
              </div>
            </div>

            {/* General Application Process */}
            <div className="result-row">
              <span className="result-label">General Application Process</span>
              <ol className="apply-steps">
                {Array.isArray(result.generalProcess) ? (
                  result.generalProcess.map((step, idx) => (
                    <li key={idx} className="step-item">
                      <span className="step-number">{idx + 1}</span>
                      <span className="step-text">{step}</span>
                    </li>
                  ))
                ) : (
                  <li className="step-item">
                    <span className="step-number">1</span>
                    <span className="step-text">{result.generalProcess}</span>
                  </li>
                )}
              </ol>
            </div>

            {/* Commonly Required Documents */}
            <div className="result-row">
              <span className="result-label">Commonly Required Documents</span>
              <div className="tags-grid">
                {Array.isArray(result.commonDocuments) ? (
                  result.commonDocuments.map((doc, idx) => (
                    <span key={idx} className="doc-tag">
                      📄 {doc}
                    </span>
                  ))
                ) : (
                  <span className="doc-tag">📄 {result.commonDocuments}</span>
                )}
              </div>
            </div>

            {/* Processing Time & Office */}
            <div className="info-grid">
              <div className="info-item">
                <span className="result-label">Expected Processing Time</span>
                <span className="result-value">⏱ {result.processingTime}</span>
              </div>
              <div className="info-item">
                <span className="result-label">Office / Service Centre</span>
                <span className="result-value">📍 {result.office}</span>
              </div>
            </div>

            {/* Recommended Next Action */}
            <div className="next-action-box">
              🎯 <strong>Recommended Next Action:</strong>
              <p>{result.nextAction}</p>
            </div>

            {/* Follow-up Question */}
            {result.followUpQuestion && (
              <div className="followup-box">
                ❓ <strong>Follow-up Question:</strong> {result.followUpQuestion}
              </div>
            )}

            {/* Guidance / Disclaimer */}
            <div className="disclaimer-box">
              ⚖ <strong>Important Guidance:</strong> {result.disclaimer}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
