import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import './css/FAQ.css'; // Import the CSS file

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(1);

  const faqs = [
    {
      question: 'How does the name generator work?',
      answer: 'Our AI-powered name generator uses advanced language models trained on successful brand names across industries. Simply input keywords related to your business, and we\'ll generate unique, memorable names with available domain checks.'
    },
    {
      question: 'What kind of business advice is available?',
      answer: 'Our advice comes from vetted industry mentors and covers topics like funding, marketing, legal, and growth strategy. You can browse posts or submit direct questions to get personalized guidance from experienced founders and experts.'
    },
    {
      question: 'Can I trademark a name generated here?',
      answer: 'While we provide trademark availability indicators, we recommend conducting a full trademark search through official channels. Our platform helps you identify potentially available names, but final legal verification is your responsibility.'
    },
    {
      question: 'How is the community moderated?',
      answer: 'We have a dedicated moderation team and AI tools that ensure quality discussions. All mentors are verified, and community guidelines are strictly enforced to maintain a professional, supportive environment for founders.'
    },
    {
      question: 'Is there a limit to the names I can generate?',
      answer: 'Free accounts get basic name generation with some limits. Founder and Agency plans include unlimited premium name generation with advanced filters, domain availability checking, and trademark preliminary searches.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-bg-radial"></div>

      <div className="faq-container">
        <div className="faq-grid">
          
          {/* --- Left Column: Header --- */}
          <div className="faq-header-content">
            <div className="faq-badge">
              <span className="faq-badge-text">FAQ</span>
            </div>

            <h2 className="faq-title">
              Your Launch Questions Answered
            </h2>

            <p className="faq-subtitle">
              Everything you need to know about naming, advice, and the community platform before signing up
            </p>
          </div>

          {/* --- Right Column: Accordion List --- */}
          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              
              return (
                <div
                  key={index}
                  className={`faq-item ${isOpen ? 'open' : 'closed'}`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="faq-toggle-btn"
                  >
                    <span className="faq-question-text">
                      {faq.question}
                    </span>
                    <div className="faq-icon-wrapper">
                      {isOpen ? (
                        <X className="faq-icon" />
                      ) : (
                        <Plus className="faq-icon" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="faq-answer-container">
                      <p className="faq-answer-text">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}