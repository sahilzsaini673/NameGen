import { ArrowRight, Twitter, Linkedin, Instagram, MessageCircle } from 'lucide-react';
import './css/footer.css'; // Import the CSS file

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        {/* --- Main Grid --- */}
        <div className="footer-grid">
          
          {/* Column 1: Brand & CTA */}
          <div className="footer-col-brand">
            <h3 className="brand-title">NameGen.ai</h3>
            <p className="brand-description">
              The collaborative platform for founders: find your name, find your network, find your next big move.
            </p>
            <button className="btn-join group">
              <span>Join the Community</span>
              <ArrowRight className="btn-join-icon" />
            </button>
          </div>

          {/* Column 2: Resources */}
          <div className="footer-col">
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-links-list">
              <li><a href="#" className="footer-link">Naming Guide</a></li>
              <li><a href="#" className="footer-link">Advice Library</a></li>
              <li><a href="#" className="footer-link">Success Stories</a></li>
              <li><a href="#" className="footer-link">Blog</a></li>
            </ul>
          </div>

          {/* Column 3: Platform */}
          <div className="footer-col">
            <h4 className="footer-heading">Platform</h4>
            <ul className="footer-links-list">
              <li><a href="#" className="footer-link">Name Generator</a></li>
              <li><a href="#community" className="footer-link">Community Feed</a></li>
              <li><a href="#" className="footer-link">Mentorship Program</a></li>
              <li><a href="#pricing" className="footer-link">Pricing</a></li>
            </ul>
          </div>

          {/* Column 4: Connect (Socials) */}
          <div className="footer-col">
            <h4 className="footer-heading">Connect</h4>
            <div className="social-links">
              <a href="#" className="social-btn">
                <Twitter className="social-icon" />
              </a>
              <a href="#" className="social-btn">
                <Linkedin className="social-icon" />
              </a>
              <a href="#" className="social-btn">
                <Instagram className="social-icon" />
              </a>
              <a href="#" className="social-btn">
                <MessageCircle className="social-icon" />
              </a>
            </div>
          </div>
        </div>

        {/* --- Bottom Section --- */}
        <div className="footer-bottom">
          
          {/* Giant Text */}
          <div className="giant-text-wrapper">
            <div className="giant-text">
              IDEAHUB
            </div>
          </div>

          {/* Copyright & Legal */}
          <div className="legal-row">
            <div className="legal-text">© 2024 NameGen.ai. All rights reserved.</div>
            <div className="legal-links">
              <a href="#" className="legal-link">Privacy Policy</a>
              <a href="#" className="legal-link">Terms of Service</a>
            </div>
          </div>
          
        </div>
      </div>
    </footer>
  );
}