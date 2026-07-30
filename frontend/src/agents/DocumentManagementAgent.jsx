import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const PRESET_SERVICES = [
  "Passport",
  "Aadhaar Card",
  "Driving Licence",
  "Voter ID (EPIC)",
  "PAN Card",
  "Ration Card",
  "Income Certificate",
  "Caste Certificate",
  "Birth Certificate",
  "Marriage Certificate"
];

export default function DocumentManagementAgent() {
  const [selectedService, setSelectedService] = useState("Passport");
  const [customService, setCustomService] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: Select Service, 2: Select Available Docs & Analyze
  const [serviceDetails, setServiceDetails] = useState(null);
  const [availableDocs, setAvailableDocs] = useState([]);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState("");

  const activeServiceQuery = customService.trim() || selectedService;

  // Step 1: Fetch required documents for selected service
  async function handleFetchRequirements(e) {
    if (e) e.preventDefault();
    if (!activeServiceQuery) return;

    setError("");
    setLoading(true);
    setAnalysisResult(null);

    try {
      const res = await fetch(`${API_URL}/api/agents/documentManagement`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: activeServiceQuery }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch document requirements.");

      setServiceDetails(data.result);
      // Pre-select all required docs by default or leave unselected for user to select
      setAvailableDocs([]); 
      setStep(2);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to backend server. Please verify port 5000."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  // Toggle checkbox for a required document
  function toggleDocSelection(doc) {
    setAvailableDocs((prev) =>
      prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]
    );
  }

  // Step 2: Submit available documents for verification & comparison
  async function handleAnalyzeDocuments(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/agents/documentManagement`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: {
            service: serviceDetails.service,
            userDocuments: availableDocs,
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed.");

      setAnalysisResult(data.result);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to server. Ensure backend is running."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setStep(1);
    setServiceDetails(null);
    setAnalysisResult(null);
    setAvailableDocs([]);
    setError("");
  }

  return (
    <div className="agent-card">
      <h2>Document Management Agent</h2>
      <p className="subtitle">
        Verify your required documents, check off what you have, and identify missing items before applying for government services.
      </p>

      {/* Step 1: Select or enter service */}
      {step === 1 && (
        <form onSubmit={handleFetchRequirements} className="form-group">
          <label>Select Government Service</label>
          <div className="preset-grid">
            {PRESET_SERVICES.map((s) => (
              <button
                type="button"
                key={s}
                className={`preset-chip${selectedService === s && !customService ? " active" : ""}`}
                onClick={() => {
                  setSelectedService(s);
                  setCustomService("");
                }}
              >
                {s}
              </button>
            ))}
          </div>

          <label htmlFor="custom-service" style={{ marginTop: "12px" }}>
            Or Enter Custom Service Name
          </label>
          <input
            id="custom-service"
            type="text"
            className="input-field"
            placeholder="e.g. Senior Citizen Identity Card..."
            value={customService}
            onChange={(e) => setCustomService(e.target.value)}
          />

          <button
            type="submit"
            className="btn-submit"
            disabled={loading || !activeServiceQuery}
            style={{ marginTop: "16px" }}
          >
            {loading ? "Identifying Documents..." : `Check Requirements for "${activeServiceQuery}"`}
          </button>
        </form>
      )}

      {/* Step 2: Document Checklist Selection */}
      {step === 2 && serviceDetails && (
        <div className="doc-checklist-section">
          <div className="service-banner">
            <div>
              <h3>🏛 {serviceDetails.service}</h3>
              <p>Below are the documents generally required. Check off the documents you already possess:</p>
            </div>
            <button className="btn-secondary" onClick={handleReset}>
              Change Service
            </button>
          </div>

          <form onSubmit={handleAnalyzeDocuments}>
            <div className="checkbox-list">
              {serviceDetails.requiredDocuments.map((doc, idx) => {
                const isChecked = availableDocs.includes(doc);
                return (
                  <label key={idx} className={`checkbox-item${isChecked ? " checked" : ""}`}>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleDocSelection(doc)}
                    />
                    <span className="doc-name">{doc}</span>
                    <span className={`status-pill ${isChecked ? "present" : "unselected"}`}>
                      {isChecked ? "✓ Selected" : "Not Selected"}
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="action-row">
              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? "Comparing Documents..." : "Analyze Document Readiness"}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setAvailableDocs([...serviceDetails.requiredDocuments])}
              >
                Select All
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setAvailableDocs([])}
              >
                Clear All
              </button>
            </div>
          </form>
        </div>
      )}

      {loading && (
        <div className="loading">
          <div className="spinner" />
          <span>Processing document details...</span>
        </div>
      )}

      {error && <div className="error-box">⚠ {error}</div>}

      {/* Step 3: Results Display */}
      {analysisResult && (
        <div className="result-card">
          <div className="result-header">
            <span>📋 Document Verification Result: {analysisResult.service}</span>
          </div>

          <div className="result-body">
            {/* Readiness Bar */}
            <div className="readiness-box">
              <div className="readiness-header">
                <span className="result-label">Document Readiness Score</span>
                <span className="readiness-value">{analysisResult.readinessPercentage}% Ready</span>
              </div>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${analysisResult.readinessPercentage}%`,
                    backgroundColor:
                      analysisResult.readinessPercentage === 100
                        ? "#059669"
                        : analysisResult.readinessPercentage >= 50
                        ? "#d97706"
                        : "#dc2626",
                  }}
                />
              </div>
            </div>

            {/* Clear Explanation */}
            <div className="explanation-box">
              <span className="result-label">📢 Citizen Guidance & Status</span>
              <p className="explanation-text">{analysisResult.explanation}</p>
            </div>

            {/* Missing Documents Warning (If Any) */}
            {analysisResult.missingDocs && analysisResult.missingDocs.length > 0 && (
              <div className="missing-alert-box">
                <span className="alert-title">⚠ Missing Documents ({analysisResult.missingDocs.length})</span>
                <ul className="missing-list">
                  {analysisResult.missingDocs.map((doc, i) => (
                    <li key={i}>❌ {doc}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Simple Document Checklist */}
            <div className="result-row">
              <span className="result-label">Document Checklist</span>
              <div className="checklist-table">
                {analysisResult.checklist.map((item, idx) => (
                  <div key={idx} className={`checklist-row ${item.status.toLowerCase()}`}>
                    <span className="checklist-status">
                      {item.status === "Present" ? "✓" : "⚠"}
                    </span>
                    <span className="checklist-name">{item.document}</span>
                    <span className={`badge-status badge-${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Office & Processing Info */}
            <div className="info-grid">
              <div className="info-item">
                <span className="result-label">Where to Apply</span>
                <span className="result-value">{analysisResult.office}</span>
              </div>
              <div className="info-item">
                <span className="result-label">Processing Timeframe</span>
                <span className="result-value">{analysisResult.timeframe}</span>
              </div>
            </div>

            {analysisResult.tips && (
              <div className="tips-box">
                💡 <strong>Helpful Tip:</strong> {analysisResult.tips}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
