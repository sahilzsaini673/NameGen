import { Search, MessageCircle, Users, MessageSquare } from 'lucide-react';
import './css/Features.css'; // Import the CSS file

export default function Features() {
  return (
    <section className="features-section">
      {/* Absolute background with the SVG pattern */}
      <div className="features-background-pattern"></div>

      <div className="features-content-wrapper">
        <div className="features-tag-container">
          <span className="features-tag-text">Platform Tools</span>
        </div>

        <h2 className="features-title">
          From Idea to Brand:<br />All the Tools You Need
        </h2>

        <p className="features-subtitle">
          Instantly generate unique names, connect with experienced mentors, and collaborate with a global network of founders
        </p>

        <div className="features-grid">
          {/* --- Feature Card 1: Name Generation --- */}
          <div className="feature-card feature-card-1 group">
            <div className="feature-icon-wrapper feature-icon-name-gen">
              <Search className="w-6 h-6 text-white" />
            </div>
            <h3 className="feature-card-title">Name Generation</h3>
            <div className="feature-card-content name-gen-content">
              <div className="name-gen-input-group">
                <input
                  type="text"
                  placeholder="sustainable coffee"
                  className="name-gen-input"
                  disabled
                />
              </div>
              <div className="name-gen-results-list">
                <div className="name-gen-result-item">
                  <span className="name-gen-result-name">EcoRoast</span>
                  <span className="name-gen-result-status status-available">✓ Available</span>
                </div>
                <div className="name-gen-result-item">
                  <span className="name-gen-result-name">BeanFuture</span>
                  <span className="name-gen-result-status status-available">✓ Available</span>
                </div>
                <div className="name-gen-result-item">
                  <span className="name-gen-result-name">TerraBrew</span>
                  <span className="name-gen-result-status status-available">✓ Available</span>
                </div>
              </div>
            </div>
          </div>

          {/* --- Feature Card 2: Business Advice --- */}
          <div className="feature-card feature-card-2 group">
            <div className="feature-icon-wrapper feature-icon-advice">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <h3 className="feature-card-title">Business Advice</h3>
            <div className="feature-card-content advice-content">
              <div className="advice-chat-message">
                <div className="advice-mentor-avatar">
                  <span className="advice-mentor-initials">MT</span>
                </div>
                <div>
                  <div className="advice-mentor-label">Mentor</div>
                  <div className="advice-question">How to bootstrap?</div>
                  <div className="advice-answer">
                    Start with MVP validation. Focus on a small, paying customer base first. Keep costs minimal and reinvest profits strategically.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* --- Feature Card 3: Community Posts --- */}
          <div className="feature-card feature-card-3 group">
            <div className="feature-icon-wrapper feature-icon-posts">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="feature-card-title">Community Posts</h3>
            <div className="feature-card-content posts-content">
              <div className="community-post-item">
                <div className="community-post-avatar"></div>
                <div className="flex-1">
                  <h4 className="community-post-title">Pre-Seed Funding Success</h4>
                  <p className="community-post-excerpt">Just closed our pre-seed round! Here's what worked...</p>
                  <div className="community-post-meta">
                    <span>❤️ 25 likes</span>
                    <span>💬 8 comments</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* --- Feature Card 4: Comment Interaction --- */}
          <div className="feature-card feature-card-4 group">
            <div className="feature-icon-wrapper feature-icon-comments">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <h3 className="feature-card-title">Comment Interaction</h3>
            <div className="comment-interaction-list">
              <div className="comment-interaction-item">
                <div className="comment-avatar avatar-green"></div>
                <div className="comment-text">Great idea! Have you validated the market?</div>
              </div>
              <div className="comment-interaction-item">
                <div className="comment-avatar avatar-blue"></div>
                <div className="comment-text">Have you checked the trademark?</div>
              </div>
              <div className="comment-interaction-item">
                <div className="comment-avatar avatar-purple"></div>
                <div className="comment-text">Need to refine the pitch deck</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}