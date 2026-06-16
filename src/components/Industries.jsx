import { useState } from "react";

const industries = [
  { icon: "ti-shopping-cart", title: "E-commerce & Retail", desc: "High-converting stores and omnichannel retail experiences." },
  { icon: "ti-hanger", title: "Fashion & Apparel", desc: "Lookbook-grade storefronts built to sell collections." },
  { icon: "ti-heart", title: "Health & Wellness", desc: "Trusted, compliant experiences for wellbeing brands." },
  { icon: "ti-stethoscope", title: "Healthcare & MedTech", desc: "Secure platforms, portals and apps for care providers." },
  { icon: "ti-school", title: "Education & E-learning", desc: "Course platforms and LMS builds that learners love." },
  { icon: "ti-home", title: "Real Estate", desc: "Listing portals with rich search and lead capture." },
  { icon: "ti-building-bank", title: "Finance & FinTech", desc: "Secure, data-driven products and dashboards." },
  { icon: "ti-device-desktop", title: "SaaS & Technology", desc: "Scalable web apps, MVPs and polished product UIs." },
  { icon: "ti-plane", title: "Travel & Hospitality", desc: "Booking-ready sites that turn browsers into guests." },
  { icon: "ti-tools-kitchen-2", title: "Food & Beverage", desc: "Tasty menus, online ordering and delivery flows." },
  { icon: "ti-sparkles", title: "Beauty & Cosmetics", desc: "Conversion-first beauty commerce and brand sites." },
  { icon: "ti-run", title: "Fitness & Sports", desc: "Memberships, booking and content for active brands." },
  { icon: "ti-briefcase", title: "Professional Services", desc: "Credible sites and CRMs that win more clients." },
  { icon: "ti-scale", title: "Legal", desc: "Polished, compliant websites for firms and practices." },
  { icon: "ti-heart-handshake", title: "Non-profit & NGO", desc: "Donation-ready sites that move people to act." },
  { icon: "ti-building-factory-2", title: "Manufacturing", desc: "B2B catalogs, portals and quote workflows." },
  { icon: "ti-car", title: "Automotive", desc: "Inventory, configurators and dealer experiences." },
  { icon: "ti-device-tv", title: "Media & Entertainment", desc: "Fast, engaging content and streaming-style sites." },
];

export default function IndustriesSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <>
      <style>{`
        .ind-section {
          background: #080c1a;
          padding: 5rem 2rem;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .ind-inner { max-width: 1100px; margin: 0 auto; }

        .ind-header { text-align: center; margin-bottom: 3.5rem; }
        .ind-eyebrow {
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
        .ind-title {
          font-size: 36px;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 1rem;
          line-height: 1.2;
        }
        .ind-title span { color: #6c63ff; }
        .ind-sub {
          font-size: 15px;
          color: #8b92b8;
          max-width: 540px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .ind-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }

        .ind-card {
          background: #131829;
          border-radius: 16px;
          border: 1px solid #1e2540;
          padding: 1.4rem 1.25rem;
          display: flex;
          align-items: flex-start;
          gap: 14px;
          cursor: default;
          transition: border-color 0.2s ease, background 0.2s ease, transform 0.18s ease;
          position: relative;
          overflow: hidden;
        }
        .ind-card::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 16px;
          box-shadow: inset 0 0 0 1px #6c63ff;
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .ind-card.hovered {
          background: #161c35;
          transform: translateY(-2px);
        }
        .ind-card.hovered::after { opacity: 1; }

        .ind-icon-wrap {
          width: 40px;
          height: 40px;
          min-width: 40px;
          border-radius: 10px;
          background: #1a1f3c;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }
        .ind-card.hovered .ind-icon-wrap { background: rgba(108,99,255,0.18); }
        .ind-icon-wrap i { font-size: 20px; color: #6c63ff; }

        .ind-text { flex: 1; }
        .ind-card-title {
          font-size: 13.5px;
          font-weight: 600;
          color: #ffffff;
          margin: 0 0 5px;
          line-height: 1.3;
        }
        .ind-card-desc {
          font-size: 12px;
          color: #8b92b8;
          line-height: 1.55;
          margin: 0;
        }

        .ind-bottom {
          text-align: center;
          margin-top: 3rem;
        }
        .ind-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #6c63ff, #4f46e5);
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          padding: 13px 28px;
          border-radius: 30px;
          border: none;
          cursor: pointer;
          transition: opacity 0.2s;
          text-decoration: none;
        }
        .ind-cta:hover { opacity: 0.88; }
        .ind-cta-note {
          display: block;
          margin-top: 1rem;
          font-size: 13px;
          color: #8b92b8;
        }

        @media (max-width: 860px) {
          .ind-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 520px) {
          .ind-grid { grid-template-columns: 1fr; }
          .ind-title { font-size: 26px; }
        }
      `}</style>

      <section className="ind-section" id="industries">
        <div className="ind-inner">
          <div className="ind-header">
            <span className="ind-eyebrow">Industries we serve</span>
            <h2 className="ind-title">
              Experience across <span>every sector</span>
            </h2>
            <p className="ind-sub">
              10+ years and 500+ projects mean we've shipped for almost every
              industry — so we arrive understanding your customers, not just
              your brief.
            </p>
          </div>

          <div className="ind-grid">
            {industries.map((item, i) => (
              <div
                key={i}
                className={`ind-card ${hovered === i ? "hovered" : ""}`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="ind-icon-wrap">
                  <i className={`ti ${item.icon}`} aria-hidden="true" />
                </div>
                <div className="ind-text">
                  <p className="ind-card-title">{item.title}</p>
                  <p className="ind-card-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="ind-bottom">
            <a href="#contact" className="ind-cta">
              <i className="ti ti-arrow-right" aria-hidden="true" />
              Start your project
            </a>
            <span className="ind-cta-note">
              Don't see your industry? We work across all sectors — just ask.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}