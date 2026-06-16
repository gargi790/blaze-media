import { useState } from "react";

const faqs = [
  {
    question: "What kind of projects do you take on?",
    answer:
      "Websites, custom web apps and software, SaaS platforms, APIs, Shopify & e-commerce stores, mobile apps, and CRM/ERP work (Zoho, HubSpot, Salesforce, Odoo). We work with clients of every size — from early-stage startups and small businesses to mid-market companies and large enterprises — and scope each project to fit.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We offer ongoing support, maintenance, and growth retainers. You're never left on your own after go-live — we're available for fixes, updates, and scaling as your business evolves.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "Every project is scoped individually. After an initial call we'll send a detailed proposal with transparent pricing. No hidden fees, no surprises.",
  },
  {
    question: "How do I get started?",
    answer:
      "Hit the 'Get Started' button, fill in a short brief, and we'll schedule a free discovery call within 24 hours to talk through your goals and next steps.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Simple websites take 2–4 weeks. Custom web apps and platforms typically run 6–16 weeks depending on complexity. We'll give you a clear timeline in your proposal.",
  },
  {
    question: "Which platforms and technologies do you specialise in?",
    answer:
      "React, Next.js, Node.js, Python, Shopify, WordPress, Webflow, AWS, Supabase, and more. We pick the right stack for your project — not the one we're most comfortable with.",
  },
  {
    question: "Do you work with our existing team and tools?",
    answer:
      "Absolutely. We slot into your workflow — whether that's Slack, Jira, Notion, GitHub, or something else. We're here to extend your team, not replace it.",
  },
  {
    question: "Do we own the code and the designs?",
    answer:
      "Yes, 100%. Full IP transfer is included in every project. The moment we're paid, everything is yours — code, designs, assets, and all.",
  },
  {
    question: "Can you integrate CRM and automation?",
    answer:
      "Yes. We integrate HubSpot, Salesforce, Zoho, Pipedrive, Zapier, Make, and custom API workflows to automate your operations and keep your stack connected.",
  },
  {
    question: "How do we stay in the loop during the project?",
    answer:
      "You get a dedicated project manager, weekly progress updates, and access to a live staging environment so you can review work at any point. No black boxes.",
  },
];

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div
      className={`faq-item ${isOpen ? "open" : ""}`}
      onClick={onToggle}
    >
      <div className="faq-header">
        <span className="faq-question">{question}</span>
        <span className="faq-icon">{isOpen ? "×" : "+"}</span>
      </div>
      {isOpen && <p className="faq-answer">{answer}</p>}
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const leftFaqs = faqs.filter((_, i) => i % 2 === 0);
  const rightFaqs = faqs.filter((_, i) => i % 2 !== 0);

  const toggle = (index) => setOpenIndex(openIndex === index ? null : index);

  return (
    <>
      <style>{`
        .faq-section {
          background: #080c1a;
          padding: 5rem 2rem;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          min-height: 100vh;
        }
        .faq-inner { max-width: 1100px; margin: 0 auto; }
        .faq-header-block { text-align: center; margin-bottom: 3.5rem; }
        .faq-eyebrow {
          display: inline-block;
          background: #1a1f3c;
          color: #6c63ff;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 6px 18px;
          border-radius: 20px;
          margin-bottom: 1.25rem;
        }
        .faq-title {
          font-size: 38px;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 1rem;
          line-height: 1.2;
        }
        .faq-subtitle {
          font-size: 15px;
          color: #8b92b8;
          max-width: 500px;
          margin: 0 auto 1.75rem;
          line-height: 1.6;
        }
        .faq-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #6c63ff, #4f46e5);
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          padding: 12px 24px;
          border-radius: 30px;
          border: none;
          cursor: pointer;
          transition: opacity 0.2s;
          text-decoration: none;
        }
        .faq-cta-btn:hover { opacity: 0.88; }
        .faq-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          align-items: start;
        }
        .faq-col { display: flex; flex-direction: column; gap: 14px; }
        .faq-item {
          background: #131829;
          border-radius: 14px;
          border: 1px solid #1e2540;
          padding: 1.1rem 1.25rem;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
          user-select: none;
        }
        .faq-item:hover { border-color: #6c63ff; }
        .faq-item.open {
          border-color: #6c63ff;
          background: #161c35;
        }
        .faq-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .faq-question {
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          line-height: 1.4;
        }
        .faq-icon {
          width: 28px;
          height: 28px;
          min-width: 28px;
          border-radius: 50%;
          background: #6c63ff;
          color: #ffffff;
          font-size: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
          font-weight: 400;
        }
        .faq-item.open .faq-icon { background: #4f46e5; }
        .faq-answer {
          font-size: 13px;
          color: #8b92b8;
          line-height: 1.65;
          margin: 0.9rem 0 0;
          padding-top: 0.9rem;
          border-top: 1px solid #1e2540;
        }
        @media (max-width: 700px) {
          .faq-grid { grid-template-columns: 1fr; }
          .faq-title { font-size: 26px; }
        }
      `}</style>

      <section className="faq-section">
        <div className="faq-inner">
          <div className="faq-header-block">
            <span className="faq-eyebrow">FAQ</span>
            <h2 className="faq-title">Frequently asked questions</h2>
            <p className="faq-subtitle">
              Everything you need to know before we start. Can't find your
              answer? We're only a message away — and happy to help.
            </p>
            <a href="#contact" className="faq-cta-btn">
              <i className="ti ti-message-circle" aria-hidden="true" />
              Ask us anything
            </a>
          </div>

          <div className="faq-grid">
            <div className="faq-col">
              {leftFaqs.map((faq) => {
                const index = faqs.indexOf(faq);
                return (
                  <FAQItem
                    key={index}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openIndex === index}
                    onToggle={() => toggle(index)}
                  />
                );
              })}
            </div>
            <div className="faq-col">
              {rightFaqs.map((faq) => {
                const index = faqs.indexOf(faq);
                return (
                  <FAQItem
                    key={index}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openIndex === index}
                    onToggle={() => toggle(index)}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}