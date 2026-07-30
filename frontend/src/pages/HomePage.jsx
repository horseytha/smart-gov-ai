import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SERVICES = [
  {
    icon: "📝",
    title: "Citizen Grievance Agent",
    desc: "Report public complaints, get them categorized by AI, and receive recommended actions with responsible department details.",
    btn: "File a Grievance",
    route: "/grievance",
    tag: "Active",
  },
  {
    icon: "📄",
    title: "Document Management Agent",
    desc: "Check required documents for any government service, identify what you have and what's missing before you apply.",
    btn: "Check Documents",
    route: "/documents",
    tag: "Active",
  },
  {
    icon: "📚",
    title: "Policy Assistant Agent",
    desc: "Understand government schemes, welfare programs, and policies in simple language with eligibility and application steps.",
    btn: "Find Schemes",
    route: "/policies",
    tag: "Active",
  },
  {
    icon: "🏛️",
    title: "Public Service Assistant",
    desc: "Find the correct government service, responsible department, and step-by-step application process for any public need.",
    btn: "Find Government Services",
    route: "/services",
    tag: "Active",
  },
  {
    icon: "⚖️",
    title: "Compliance Monitoring Agent",
    desc: "Verify government processes and departmental actions against applicable rules, regulations, and compliance standards.",
    btn: "Check Compliance",
    route: "/compliance",
    tag: "Active",
  },
  {
    icon: "📊",
    title: "Executive Decision Support",
    desc: "Analyze governance data, identify trends, and receive AI-powered insights to support executive-level decision making.",
    btn: "Launch Dashboard",
    route: "/decision-support",
    tag: "Active",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Single or Multi-Agent",
    desc: "Use specialized individual AI workers or launch the central SmartGov Multi-Agent Assistant.",
  },
  {
    step: "02",
    title: "Describe Your Need",
    desc: "Enter your query, complaint, or service request in plain language — no technical knowledge required.",
  },
  {
    step: "03",
    title: "AI Collaboration & Routing",
    desc: "Our SmartGov Coordinator dynamically routes your request to relevant specialized agents.",
  },
  {
    step: "04",
    title: "Synthesized Guidance",
    desc: "Receive one unified, clear response combining policy eligibility, document checklists, and application steps.",
  },
];

const POPULAR_SERVICES = [
  { icon: "🪪", label: "Aadhaar Card" },
  { icon: "🛂", label: "Passport" },
  { icon: "🚗", label: "Driving Licence" },
  { icon: "🗳️", label: "Voter ID" },
  { icon: "💳", label: "PAN Card" },
  { icon: "🏠", label: "Ration Card" },
  { icon: "📜", label: "Income Certificate" },
  { icon: "👶", label: "Birth Certificate" },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/smartgov-ai?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  }

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="home-page">
      {/* ── Hero ── */}
      <section className="hero-section">
        <div className="hero-bg-pattern" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-badge">🇮🇳 Digital Governance Multi-Agent Ecosystem</div>
          <h1 className="hero-title">
            Welcome to <span className="hero-highlight">SmartGov AI</span>
          </h1>
          <p className="hero-subtitle">Your Intelligent Multi-Agent Gateway to Government Services</p>
          <p className="hero-desc">
            Access public services, understand government schemes, manage documents, and resolve
            grievances with the help of six specialized AI agents collaborating in real time.
          </p>

          <form className="hero-search" onSubmit={handleSearch}>
            <div className="search-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Ask SmartGov AI Multi-Agent Assistant anything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-btn">Ask AI</button>
            </div>
          </form>

          <div className="hero-actions">
            <button className="btn-primary" onClick={() => navigate("/smartgov-ai")}>
              🚀 Launch SmartGov AI Multi-Agent
            </button>
            <button className="btn-outline-white" onClick={() => scrollTo("services")}>
              Individual AI Services
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">6</span>
              <span className="stat-label">Specialized AI Workers</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-num">1</span>
              <span className="stat-label">Central Coordinator</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-num">24/7</span>
              <span className="stat-label">Multi-Agent System</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Multi-Agent Feature Banner ── */}
      <section className="multi-banner-section">
        <div className="section-inner">
          <div className="multi-banner-card">
            <div className="multi-banner-content">
              <span className="multi-banner-tag">🌟 Multi-Agent Orchestration</span>
              <h2>🚀 SmartGov AI Multi-Agent Assistant</h2>
              <p>
                One intelligent assistant powered by six specialized AI agents working together.
                Describe complex requests and watch our Coordinator route, execute, and synthesize answers in real-time.
              </p>
              <div className="multi-banner-agents">
                <span>📝 Grievance</span> • <span>📄 Documents</span> • <span>📚 Policies</span> • <span>🏛️ Services</span> • <span>⚖️ Compliance</span> • <span>📊 Decision Support</span>
              </div>
            </div>
            <button className="btn-multi-launch" onClick={() => navigate("/smartgov-ai")}>
              Launch SmartGov AI →
            </button>
          </div>
        </div>
      </section>

      {/* ── Popular Services ── */}
      <section className="popular-section">
        <div className="section-inner">
          <p className="popular-label">Popular Government Services</p>
          <div className="popular-grid">
            {POPULAR_SERVICES.map((s) => (
              <button
                key={s.label}
                className="popular-chip"
                onClick={() => navigate(`/services?q=${encodeURIComponent(s.label)}`)}
              >
                <span>{s.icon}</span>
                <span>{s.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Individual AI Services ── */}
      <section className="services-section" id="services">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-eyebrow">Individual Specialized Workers</span>
            <h2 className="section-title">Standalone AI Services</h2>
            <p className="section-desc">
              Prefer targeting a single agent? Access all six individual AI assistants separately for focused domain inquiries.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className={`service-card${s.tag === "Soon" ? " service-card--soon" : ""}`}
              >
                <div className="service-card-top">
                  <span className="service-icon">{s.icon}</span>
                  {s.tag === "Active" && (
                    <span className="active-badge">● Live</span>
                  )}
                </div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-desc">{s.desc}</p>
                <button
                  className="service-btn"
                  onClick={() => navigate(s.route)}
                >
                  {s.btn}
                  <span className="btn-arrow">→</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="how-section" id="how-it-works">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-eyebrow">Multi-Agent Workflow</span>
            <h2 className="section-title">How SmartGov AI Collaborates</h2>
          </div>
          <div className="how-grid">
            {HOW_IT_WORKS.map((item, i) => (
              <div className="how-card" key={i}>
                <div className="how-step-num">{item.step}</div>
                <h3 className="how-title">{item.title}</h3>
                <p className="how-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why SmartGov ── */}
      <section className="why-section">
        <div className="section-inner why-inner">
          <div className="why-text">
            <span className="section-eyebrow">Why SmartGov AI</span>
            <h2 className="section-title">Built for Every Citizen</h2>
            <ul className="why-list">
              <li><span className="why-check">✓</span> Central AI Coordinator for seamless multi-agent collaboration</li>
              <li><span className="why-check">✓</span> Dynamic routing to specialized workers based on user intent</li>
              <li><span className="why-check">✓</span> Plain-language explanations — no bureaucratic jargon</li>
              <li><span className="why-check">✓</span> Available 24/7 — no waiting in queues</li>
              <li><span className="why-check">✓</span> Covers grievances, documents, policies, services, compliance, and decision support</li>
              <li><span className="why-check">✓</span> Fallback rule-based engine ensures uninterrupted service</li>
            </ul>
          </div>
          <div className="why-cards">
            <div className="why-stat-card">
              <span className="why-stat-icon">🤖</span>
              <span className="why-stat-val">Multi-Agent</span>
              <span className="why-stat-sub">Collaborative AI</span>
            </div>
            <div className="why-stat-card">
              <span className="why-stat-icon">⚡</span>
              <span className="why-stat-val">Instant</span>
              <span className="why-stat-sub">Real-time routing</span>
            </div>
            <div className="why-stat-card">
              <span className="why-stat-icon">🔒</span>
              <span className="why-stat-val">Reliable</span>
              <span className="why-stat-sub">Synthesized results</span>
            </div>
            <div className="why-stat-card">
              <span className="why-stat-icon">🌐</span>
              <span className="why-stat-val">Accessible</span>
              <span className="why-stat-sub">For every citizen</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section className="about-section" id="about">
        <div className="section-inner about-inner">
          <div className="section-header">
            <span className="section-eyebrow">About the Platform</span>
            <h2 className="section-title">SmartGov AI – Digital Governance Ecosystem</h2>
            <p className="section-desc">
              SmartGov AI is an intelligent digital governance platform that connects citizens with
              government services through specialized AI agents orchestrated by a central SmartGov Coordinator.
              Whether you need to file a complaint, check document requirements, or determine scheme eligibility,
              our multi-agent system synthesizes all answers into one clear guidance report.
            </p>
          </div>
        </div>
      </section>

      {/* ── Dedicated Multi-Agent Section ── */}
      <section className="cta-section">
        <div className="section-inner cta-inner">
          <div className="cta-icon">🚀</div>
          <h2 className="cta-title">🚀 SmartGov AI Multi-Agent Assistant</h2>
          <p className="cta-desc">
            One intelligent assistant powered by six specialized AI agents working together.
          </p>
          <button className="btn-primary btn-cta-active" onClick={() => navigate("/smartgov-ai")}>
            Launch SmartGov AI →
          </button>
        </div>
      </section>
    </div>
  );
}
