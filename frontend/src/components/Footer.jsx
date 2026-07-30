import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="emblem-icon">🏛</span>
            <span className="footer-brand-name">SmartGov AI</span>
          </div>
          <p className="footer-tagline">
            Empowering citizens through intelligent, accessible, and transparent digital governance.
          </p>
        </div>

        <div className="footer-links-group">
          <h4>AI Services</h4>
          <ul>
            <li><Link to="/grievance">Citizen Grievance Agent</Link></li>
            <li><Link to="/documents">Document Management Agent</Link></li>
            <li><Link to="/policies">Policy Assistant Agent</Link></li>
            <li><Link to="/services">Public Service Assistant</Link></li>
            <li><Link to="/compliance">Compliance Monitoring Agent</Link></li>
            <li><Link to="/decision-support">Executive Decision Support</Link></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4>Platform</h4>
          <ul>
            <li><a href="/#about">About SmartGov AI</a></li>
            <li><a href="/#how-it-works">How It Works</a></li>
            <li><a href="/#services">All Services</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} SmartGov AI – Digital Governance Ecosystem. Built for citizens, powered by AI.</p>
      </div>
    </footer>
  );
}
