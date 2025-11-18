import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './css/Testimonilas.css'; // Import the CSS file

export default function Testimonials() {
  const testimonials = [
    {
      text: "NameGen helped us find the perfect brand name in minutes. The AI suggestions were spot-on, and we immediately knew when we found 'the one'. Saved us weeks of brainstorming!",
      name: 'Alex T.',
      title: 'Founder, E-commerce Startup',
      image: 'AT'
    },
    {
      text: "The mentor network is invaluable. I got practical advice on our funding strategy within hours, from people who've actually been there. It completely changed our approach and we closed our seed round.",
      name: 'Sarah K.',
      title: 'CEO, SaaS Platform',
      image: 'SK'
    },
    {
      text: "Being part of this community has been transformative. The quality of discussions and the willingness of members to help each other is unlike any other platform. I've made genuine connections that led to partnerships.",
      name: 'Marco V.',
      title: 'Creative Director, Digital Agency',
      image: 'MV'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials-section">
      <div className="testimonials-bg-radial"></div>

      <div className="testimonials-container">
        <div className="testimonials-badge">
          <span className="testimonials-badge-text">Founder Stories</span>
        </div>

        <h2 className="testimonials-title">
          The Community That Built Our Brand
        </h2>

        <p className="testimonials-subtitle">
          Hear from founders who found their perfect business name and critical advice on our platform
        </p>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`testimonial-card ${index === currentIndex ? 'active' : 'inactive'}`}
              onClick={() => setCurrentIndex(index)}
            >
              <p className="testimonial-text">
                "{testimonial.text}"
              </p>

              <div className="testimonial-author">
                <div className="author-avatar">
                  <span className="author-initials">{testimonial.image}</span>
                </div>
                <div className="author-info">
                  <div className="author-name">{testimonial.name}</div>
                  <div className="author-title">{testimonial.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="testimonials-controls">
          {/* Progress Indicators */}
          <div className="control-indicators">
            {testimonials.map((_, index) => (
              <div 
                key={index} 
                className={`indicator-bar ${index === currentIndex ? 'active' : ''}`}
              ></div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="control-buttons">
            <button onClick={prev} className="nav-btn">
              <ChevronLeft className="nav-icon" />
            </button>
            <button onClick={next} className="nav-btn">
              <ChevronRight className="nav-icon" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}