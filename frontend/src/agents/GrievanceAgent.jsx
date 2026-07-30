import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const RESULT_FIELDS = [
  { key: "summary", label: "Complaint Summary" },
  { key: "category", label: "Category" },
  { key: "priority", label: "Priority" },
  { key: "department", label: "Responsible Department" },
  { key: "recommendedAction", label: "Recommended Action" },
];

export default function GrievanceAgent() {
  const [complaint, setComplaint] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/agents/grievance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: complaint }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setResult(data.result);
    } catch (err) {
      setError(err.message === "Failed to fetch"
        ? "Cannot connect to the server. Make sure the backend is running on port 5000."
        : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="agent-card">
      <h2>Citizen Grievance Agent</h2>
      <p className="subtitle">
        Describe your complaint and the AI agent will analyze it, categorize it,
        and suggest the appropriate action.
      </p>

      <form onSubmit={handleSubmit} className="form-group">
        <label htmlFor="complaint">Your Complaint</label>
        <textarea
          id="complaint"
          placeholder="e.g. There is a large pothole on the main road near my college that is causing accidents..."
          value={complaint}
          onChange={(e) => setComplaint(e.target.value)}
          maxLength={1000}
          disabled={loading}
        />
        <span className="char-count">{complaint.length} / 1000</span>
        <button
          type="submit"
          className="btn-submit"
          disabled={loading || complaint.trim().length < 10}
        >
          {loading ? "Analyzing…" : "Submit Complaint"}
        </button>
      </form>

      {loading && (
        <div className="loading">
          <div className="spinner" />
          <span>Analyzing your complaint…</span>
        </div>
      )}

      {error && <div className="error-box">⚠ {error}</div>}

      {result && (
        <div className="result-card">
          <div className="result-header">
            <span>✅ Analysis Complete</span>
          </div>
          <div className="result-body">
            {RESULT_FIELDS.map(({ key, label }) => (
              <div className="result-row" key={key}>
                <span className="result-label">{label}</span>
                {key === "priority" ? (
                  <span className={`priority-badge priority-${result[key]}`}>
                    {result[key]}
                  </span>
                ) : (
                  <span className="result-value">{result[key]}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
