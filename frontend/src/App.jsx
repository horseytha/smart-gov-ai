import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import SmartGovMultiAgent from "./agents/SmartGovMultiAgent";
import GrievanceAgent from "./agents/GrievanceAgent";
import PolicyAssistantAgent from "./agents/PolicyAssistantAgent";
import DocumentManagementAgent from "./agents/DocumentManagementAgent";
import PublicServiceAssistantAgent from "./agents/PublicServiceAssistantAgent";
import ComplianceMonitoringAgent from "./agents/ComplianceMonitoringAgent";
import ExecutiveDecisionSupportAgent from "./agents/ExecutiveDecisionSupportAgent";

const AGENT_TABS = [
  { path: "/smartgov-ai", label: "🚀 SmartGov AI Multi-Agent" },
  { path: "/grievance", label: "🗣 File Grievance" },
  { path: "/policies", label: "🎯 Find Schemes" },
  { path: "/documents", label: "📋 Check Documents" },
  { path: "/services", label: "🏛️ Find Services" },
  { path: "/compliance", label: "⚖️ Check Compliance" },
  { path: "/decision-support", label: "📊 Decision Support" },
];

function AgentContainer({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <main className="app-main">
      <nav className="tab-nav">
        {AGENT_TABS.map((tab) => (
          <button
            key={tab.path}
            className={`tab-btn${location.pathname === tab.path ? " tab-btn--active" : ""}`}
            onClick={() => navigate(tab.path)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
      {children}
    </main>
  );
}

function PageLayout({ children, isAgent = true }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      {isAgent ? <AgentContainer>{children}</AgentContainer> : children}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PageLayout isAgent={false}><HomePage /></PageLayout>} />
        <Route path="/smartgov-ai" element={<PageLayout><SmartGovMultiAgent /></PageLayout>} />
        <Route path="/multi-agent" element={<PageLayout><SmartGovMultiAgent /></PageLayout>} />
        <Route path="/grievance" element={<PageLayout><GrievanceAgent /></PageLayout>} />
        <Route path="/policies" element={<PageLayout><PolicyAssistantAgent /></PageLayout>} />
        <Route path="/documents" element={<PageLayout><DocumentManagementAgent /></PageLayout>} />
        <Route path="/services" element={<PageLayout><PublicServiceAssistantAgent /></PageLayout>} />
        <Route path="/compliance" element={<PageLayout><ComplianceMonitoringAgent /></PageLayout>} />
        <Route path="/decision-support" element={<PageLayout><ExecutiveDecisionSupportAgent /></PageLayout>} />
      </Routes>
    </BrowserRouter>
  );
}
