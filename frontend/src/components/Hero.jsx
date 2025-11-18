import { ArrowRight, Play } from 'lucide-react';
import './css/Hero.css';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate('/login');
  }
  return (
    <section className="hero-section">
      <div className="hero-background-radial"></div>

      <div className="hero-content-wrapper">
        <nav className="hero-nav">
          <div className="hero-logo">NameGen</div>

          <div className="hero-nav-links-desktop">
            {/* <a href="#advice" className="nav-link">Advice</a> */}
            {/* <a href="#community" className="nav-link">Community</a> */}
            {/* <a href="#pricing" className="nav-link">Pricing</a> */}
            {/* <a href="#contact" className="nav-link">Contact</a> */}
          </div>

          <div className="hero-auth-buttons">
            <button onClick={handleClick} className="btn-signin">
              Sign In
            </button>
            {/* <button className="btn-start-naming">
              Start Naming
            </button> */}
          </div>
        </nav>

        <div className="hero-tagline-container">
          <div className="hero-tagline-content">
            <span className="hero-tagline-badge">NEW</span>
            <span className="hero-tagline-text">AI-Powered Name Generator just upgraded!</span>
          </div>
        </div>

        <div className="hero-main-layout">
          <div>
            <h1 className="hero-title">
              Name Your Idea,<br />Grow Your Vision
            </h1>

            <p className="hero-subtitle">
              The ultimate platform for name generation, expert business advice, and peer collaboration
            </p>

            <div className="hero-cta-group">
              <button className="btn-primary group">
                <span className="font-semibold">Generate Your First Name</span>
                <ArrowRight className="w-5 h-5 hero-arrow-icon" />
              </button>

              <button className="btn-secondary">
                <div className="btn-secondary-icon-wrapper">
                  <Play className="w-4 h-4 btn-secondary-icon" />
                </div>
                <span className="font-semibold">Explore Community</span>
              </button>
            </div>
          </div>

          <div className="hero-graphics-container">
            <div className="hero-graphics-inner">
              <div className="graphic-cube cube-1"></div>
              <div className="graphic-cube cube-2"></div>
              <div className="graphic-cube cube-3"></div>
            </div>
          </div>
        </div>

        <div className="hero-sponsor-bar">
          <div className="hero-sponsor-list">
            <span className="sponsor-item">Y Combinator</span>
            <span className="sponsor-item">TechCrunch</span>
            <span className="sponsor-item">Forbes</span>
            <span className="sponsor-item">Product Hunt</span>
            <span className="sponsor-item">Startup Grind</span>
          </div>
        </div>
      </div>
    </section>
  );
}