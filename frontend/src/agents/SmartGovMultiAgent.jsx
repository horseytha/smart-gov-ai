import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const COMPLEX_SCENARIOS = [
  {
    title: "🎓 Scholarship Application",
    prompt: "I am a college student looking for a government scholarship. Tell me if I may be eligible, what documents I need, and where I can apply.",
    tag: "Multi-Agent Scenario 1",
    agentsExpected: ["Policy Assistant Agent", "Document Management Agent", "Public Service Assistant Agent"]
  },
  {
    title: "🛣️ Citizen Complaint",
    prompt: "There is a major pothole near my college. I want to report it and know which department is responsible and what the complaint process is.",
    tag: "Multi-Agent Scenario 2",
    agentsExpected: ["Citizen Grievance Agent", "Public Service Assistant Agent", "Compliance Monitoring Agent"]
  },
  {
    title: "📊 Administrative Decision Support",
    prompt: "Our district has seen a 30% increase in road complaints and a 10% decrease in water complaints. Which area should be prioritized?",
    tag: "Multi-Agent Scenario 3",
    agentsExpected: ["Citizen Grievance Agent", "Executive Decision Support Agent"]
  }
];

const ALL_AGENTS_METADATA = [
  { key: "grievance", name: "Citizen Grievance Agent", icon: "📝", desc: "Analyzes and categorizes citizen complaints" },
  { key: "documentManagement", name: "Document Management Agent", icon: "📄", desc: "Checks required & missing documents" },
  { key: "policyAssistant", name: "Policy Assistant Agent", icon: "📚", desc: "Explains schemes & welfare policies" },
  { key: "publicServiceAssistant", name: "Public Service Assistant Agent", icon: "🏛️", desc: "Identifies government service & department" },
  { key: "complianceMonitoring", name: "Compliance Monitoring Agent", icon: "⚖️", desc: "Evaluates rules & compliance standards" },
  { key: "executiveDecisionSupport", name: "Executive Decision Support Agent", icon: "📊", desc: "Analyzes governance data & insights" }
];

export default function SmartGovMultiAgent() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("synthesis");

  async function handleSubmit(e) {
    if (e) e.preventDefault();
    if (!message.trim() || message.trim().length < 5) return;

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/agents/smartGovCoordinator`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: message }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Coordinator request failed. Please try again.");
      }

      setResult(data);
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

  function handleScenarioClick(promptText) {
    setMessage(promptText);
  }

  function formatInlineMarkdown(text) {
    if (!text) return text;
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  }

  function renderFormattedResponse(text) {
    if (!text) return null;
    const lines = text.split("\n");
    return lines.map((line, i) => {
      if (line.startsWith("### ")) {
        return <h3 key={i} className="synth-h3">{formatInlineMarkdown(line.replace("### ", ""))}</h3>;
      }
      if (line.startsWith("#### ")) {
        return <h4 key={i} className="synth-h4">{formatInlineMarkdown(line.replace("#### ", ""))}</h4>;
      }
      if (line.startsWith("- ")) {
        return <li key={i} className="synth-li">{formatInlineMarkdown(line.replace("- ", ""))}</li>;
      }
      if (line.startsWith("---")) {
        return <hr key={i} className="synth-hr" />;
      }
      if (line.trim().length === 0) {
        return <div key={i} style={{ height: "8px" }} />;
      }
      return <p key={i} className="synth-p">{formatInlineMarkdown(line)}</p>;
    });
  }

  return (
    <div className="agent-card multi-agent-wrapper">
      <div className="multi-agent-header">
        <div className="badge-multi">🚀 SmartGov Orchestrator</div>
        <h2>🚀 SmartGov AI Multi-Agent Assistant</h2>
        <p className="subtitle">
          "Describe your government-related request. Our specialized AI agents will collaborate to help you."
        </p>
      </div>

      {/* ── 3 Complex Demonstration Scenarios ── */}
      <div className="scenarios-container">
        <div className="scenarios-label">⚡ Real-World Collaboration Scenarios:</div>
        <div className="scenarios-grid">
          {COMPLEX_SCENARIOS.map((sc, idx) => (
            <div
              key={idx}
              className="scenario-card"
              onClick={() => handleScenarioClick(sc.prompt)}
            >
              <div className="scenario-card-top">
                <span className="scenario-title">{sc.title}</span>
                <span className="scenario-tag">{sc.tag}</span>
              </div>
              <p className="scenario-prompt">"{sc.prompt}"</p>
              <div className="scenario-agents">
                <span className="expected-label">Expected Agents:</span>
                {sc.agentsExpected.map((a, aIdx) => (
                  <span key={aIdx} className="agent-chip-mini">
                    {a.replace(" Agent", "")}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Natural Language Request Form ── */}
      <form onSubmit={handleSubmit} className="form-group" style={{ marginTop: "24px" }}>
        <label htmlFor="multi-query">Ask SmartGov AI</label>
        <textarea
          id="multi-query"
          placeholder="Describe your government request, complaint, scheme inquiry, or administrative decision query in plain language..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={1200}
          rows={4}
          disabled={loading}
        />
        <span className="char-count">{message.length} / 1200</span>
        <button
          type="submit"
          className="btn-submit btn-submit-multi"
          disabled={loading || message.trim().length < 5}
        >
          {loading ? "SmartGov Coordinator Collaborating..." : "🚀 Ask SmartGov AI"}
        </button>
      </form>

      {/* ── Loading Indicator ── */}
      {loading && (
        <div className="loading" style={{ marginTop: "20px" }}>
          <div className="spinner" />
          <span>SmartGov Coordinator is analyzing request and collaborating across specialized agents...</span>
        </div>
      )}

      {/* ── Error Box ── */}
      {error && <div className="error-box">⚠ {error}</div>}

      {/* ── Multi-Agent Results Output ── */}
      {result && (
        <div className="multi-result-container">
          {/* Selected Agents Summary Header */}
          <div style={{ marginBottom: "16px", padding: "12px 16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
            <div>
              <span style={{ fontSize: "0.85rem", fontWeight: "700", color: "#475569", marginRight: "8px" }}>🎯 Intent Identified:</span>
              <span className="intent-badge" style={{ background: "#e0f2fe", color: "#0369a1", border: "1px solid #bae6fd" }}>{result.intent}</span>
            </div>
            <div>
              <span style={{ fontSize: "0.85rem", fontWeight: "700", color: "#475569", marginRight: "8px" }}>🤖 Selected Agents:</span>
              {result.agentsUsed.map((agentName, idx) => (
                <span key={idx} className="agent-chip-mini" style={{ background: "#dcfce7", color: "#15803d", border: "1px solid #86efac", marginRight: "4px" }}>
                  ✓ {agentName.replace(" Agent", "")}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation Tabs between Synthesized Response and Individual Worker Outputs */}
          <div className="multi-result-tabs">
            <button
              className={`multi-tab-btn ${activeTab === "synthesis" ? "active" : ""}`}
              onClick={() => setActiveTab("synthesis")}
            >
              🎯 Final Synthesized Response
            </button>
            <button
              className={`multi-tab-btn ${activeTab === "agents" ? "active" : ""}`}
              onClick={() => setActiveTab("agents")}
            >
              🤖 Individual Agent Results ({result.agentsUsed.length})
            </button>
          </div>

          {/* Tab 1: Final Synthesized Response */}
          {activeTab === "synthesis" && (
            <div className="result-card synthesized-card">
              <div className="result-header synth-header">
                <span className="synth-badge">✅ Multi-Agent Aggregation Complete</span>
                <span className="synth-agents-count">
                  Collaborated: {result.agentsUsed.join(" • ")}
                </span>
              </div>
              <div className="result-body synth-body">
                {renderFormattedResponse(result.finalResponse)}
              </div>
            </div>
          )}

          {/* Tab 2: Individual Worker Agent Outputs */}
          {activeTab === "agents" && (
            <div className="individual-agents-grid">
              {Object.entries(result.agentResults).map(([key, agentData]) => {
                const meta = ALL_AGENTS_METADATA.find((a) => a.key === key) || {
                  name: key,
                  icon: "⚙️"
                };

                return (
                  <div key={key} className="individual-agent-card">
                    <div className="ind-agent-header">
                      <span>{meta.icon} {meta.name}</span>
                      <span className="ind-status-badge">Success</span>
                    </div>
                    <pre className="ind-agent-json">
                      {JSON.stringify(agentData, null, 2)}
                    </pre>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
