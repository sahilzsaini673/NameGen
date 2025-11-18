import { Lightbulb, HandshakeIcon, TrendingUp, MousePointer } from 'lucide-react';
import './css/Achievement.css'; // Import the CSS file

export default function Achievement() {
  const metrics = [
    { icon: Lightbulb, number: '10K+', label: 'Business Names Generated', delay: '0s' },
    { icon: HandshakeIcon, number: '95%', label: 'Positive Feedback Rate', delay: '0.1s' },
    { icon: TrendingUp, number: '500', label: 'Active Mentors', delay: '0.2s' }
  ];

  return (
    <section className="achievement-section">
      <div className="achievement-bg-radial"></div>

      <div className="achievement-container">
        <div className="achievement-grid">
          
          {/* --- Left Content --- */}
          <div className="achievement-content">
            <div className="achievement-badge">
              <span className="achievement-badge-text">Our Impact</span>
            </div>

            <h2 className="achievement-title">
              The Engine Driving Startup Success
            </h2>

            <p className="achievement-subtitle">
              From solo founders to growing agencies, we've empowered thousands of businesses to find their voice and scale with confidence
            </p>
          </div>

          {/* --- Right Content (Cards) --- */}
          <div className="achievement-cards-wrapper">
            <div className="achievement-cards-stack">
              {metrics.map((metric, index) => (
                <div
                  key={index}
                  className="metric-card group"
                  // We pass the dynamic values as CSS variables so hover states 
                  // can use them without overwriting the transform property.
                  style={{
                    '--animation-delay': metric.delay,
                    '--offset-x': `${index * 20}px`,
                    '--rotate-y': `${index * -2}deg`
                  }}
                >
                  <div className="metric-header">
                    <div className="metric-icon-wrapper">
                      <metric.icon className="metric-icon" />
                    </div>
                    <MousePointer className="metric-pointer-icon" />
                  </div>

                  <div className="metric-body">
                    <div className="metric-number">
                      {metric.number}
                    </div>
                    <div className="metric-label">
                      {metric.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}