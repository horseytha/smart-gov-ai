import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const SAMPLE_QUESTIONS = [
  "I am a college student. Are there any government scholarship schemes I can apply for?",
  "What benefits and pension schemes are available for senior citizens?",
  "I am a farmer. What government schemes may be available to me?",
  "What healthcare benefits and insurance are available for low-income families?",
  "What government loan schemes exist for small business startups?"
];

export default function PolicyAssistantAgent() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    if (e) e.preventDefault();
    if (!query.trim() || query.trim().length < 5) return;

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/agents/policyAssistant`, {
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
      <h2>Policy Assistant Agent</h2>
      <p className="subtitle">
        Ask questions about government policies, welfare schemes, eligibility rules, and benefit programs in plain language.
      </p>

      {/* Sample Question Chips */}
      <div className="sample-section">
        <span className="sample-label">💡 Try Asking:</span>
        <div className="sample-chips">
          {SAMPLE_QUESTIONS.map((q, idx) => (
            <button
              key={idx}
              type="button"
              className="sample-chip"
              onClick={() => handleSelectSample(q)}
            >
              "{q}"
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-group" style={{ marginTop: "16px" }}>
        <label htmlFor="policy-query">Your Question</label>
        <textarea
          id="policy-query"
          placeholder="e.g. What government schemes are available for college students?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          maxLength={1000}
          disabled={loading}
        />
        <span className="char-count">{query.length} / 1000</span>
        <button
          type="submit"
          className="btn-submit"
          disabled={loading || query.trim().length < 5}
        >
          {loading ? "Analyzing Policy..." : "Ask Policy Assistant"}
        </button>
      </form>

      {loading && (
        <div className="loading">
          <div className="spinner" />
          <span>Searching policies and simplifying details...</span>
        </div>
      )}

      {error && <div className="error-box">⚠ {error}</div>}

      {/* Structured Result Display */}
      {result && (
        <div className="result-card">
          <div className="result-header">
            <span className="policy-badge-category">{result.category || "Government Policy"}</span>
            <span className="policy-title-text">🏛 {result.scheme}</span>
          </div>

          <div className="result-body">
            {/* Description */}
            <div className="result-row">
              <span className="result-label">Overview</span>
              <p className="result-value desc-text">{result.description}</p>
            </div>

            {/* Target Beneficiaries */}
            <div className="result-row">
              <span className="result-label">Target Beneficiaries</span>
              <div className="beneficiary-box">
                👥 {result.targetBeneficiaries}
              </div>
            </div>

            {/* Eligibility Criteria */}
            <div className="result-row">
              <span className="result-label">Eligibility Criteria</span>
              <ul className="policy-list">
                {Array.isArray(result.eligibility) ? (
                  result.eligibility.map((item, idx) => (
                    <li key={idx} className="policy-list-item">
                      <span className="bullet">✔</span> {item}
                    </li>
                  ))
                ) : (
                  <li className="policy-list-item">{result.eligibility}</li>
                )}
              </ul>
            </div>

            {/* Major Benefits */}
            <div className="result-row">
              <span className="result-label">Major Benefits</span>
              <ul className="policy-list">
                {Array.isArray(result.benefits) ? (
                  result.benefits.map((item, idx) => (
                    <li key={idx} className="policy-list-item benefit-item">
                      <span className="bullet">🎁</span> {item}
                    </li>
                  ))
                ) : (
                  <li className="policy-list-item benefit-item">{result.benefits}</li>
                )}
              </ul>
            </div>

            {/* Commonly Required Documents */}
            <div className="result-row">
              <span className="result-label">Required Documents</span>
              <div className="tags-grid">
                {Array.isArray(result.requiredDocuments) ? (
                  result.requiredDocuments.map((doc, idx) => (
                    <span key={idx} className="doc-tag">
                      📄 {doc}
                    </span>
                  ))
                ) : (
                  <span className="doc-tag">📄 {result.requiredDocuments}</span>
                )}
              </div>
            </div>

            {/* How to Apply */}
            <div className="result-row">
              <span className="result-label">How to Apply</span>
              <ol className="apply-steps">
                {Array.isArray(result.howToApply) ? (
                  result.howToApply.map((step, idx) => (
                    <li key={idx} className="step-item">
                      <span className="step-number">{idx + 1}</span>
                      <span className="step-text">{step}</span>
                    </li>
                  ))
                ) : (
                  <li className="step-item">
                    <span className="step-number">1</span>
                    <span className="step-text">{result.howToApply}</span>
                  </li>
                )}
              </ol>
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
