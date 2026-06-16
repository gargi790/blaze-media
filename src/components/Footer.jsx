export default function Footer() {
  const services = [
    "Web Development",
    "Custom Software Development",
    "App Development",
    "E-commerce & Shopify",
    "ERP / CRM Solutions",
    "AI & Automation",
    "Product Design",
    "Digital Marketing & SEO",
    "Maintenance & Support",
  ];

  const cms = [
    "Shopify",
    "Shopify Plus",
    "WooCommerce",
    "WordPress",
    "Webflow",
    "Squarespace",
    "Wix",
    "BigCommerce",
    "Magento",
  ];

  const crm = ["Zoho", "HubSpot", "Salesforce", "Odoo", "Klaviyo", "Brevo", "n8n"];

  const legal = [
    "Privacy Policy",
    "Terms & Conditions",
    "Cookie Settings",
    "Contact Us",
  ];

  return (
    <>
      <style>{`
        .footer {
          background: #0a0e1f;
          border-top: 1px solid #1e2540;
          padding: 4rem 2rem 2rem;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .footer-inner {
          max-width: 1100px;
          margin: 0 auto;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1.2fr 1.2fr 1fr 1.2fr;
          gap: 2.5rem;
          padding-bottom: 3rem;
          border-bottom: 1px solid #1e2540;
        }

        /* Brand col */
        .footer-brand-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 1.25rem;
          text-decoration: none;
        }
        .footer-logo-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: linear-gradient(135deg, #6c63ff, #4f46e5);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          font-weight: 700;
          color: #fff;
          flex-shrink: 0;
        }
        .footer-logo-text {
          font-size: 20px;
          font-weight: 700;
          color: #ffffff;
        }
        .footer-logo-text span { color: #6c63ff; }
        .footer-desc {
          font-size: 13px;
          color: #8b92b8;
          line-height: 1.7;
          margin: 0 0 1.5rem;
          max-width: 280px;
        }

        .footer-certified-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #8b92b8;
          text-transform: uppercase;
          margin-bottom: 0.75rem;
        }
        .footer-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 1.5rem;
        }
        .footer-badge {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          border: 1px solid #1e2540;
          background: #131829;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 700;
          color: #6c63ff;
        }

        .footer-address {
          font-size: 12px;
          color: #555e7a;
          line-height: 1.6;
          margin: 0;
        }

        /* Nav cols */
        .footer-col-title {
          font-size: 13px;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 1.25rem;
          letter-spacing: 0.02em;
        }
        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-links li a {
          font-size: 13px;
          color: #8b92b8;
          text-decoration: none;
          transition: color 0.15s ease;
        }
        .footer-links li a:hover { color: #6c63ff; }

        /* Email */
        .footer-email {
          display: block;
          margin-top: 1rem;
          font-size: 12.5px;
          color: #6c63ff;
          text-decoration: none;
          word-break: break-all;
          transition: opacity 0.15s;
        }
        .footer-email:hover { opacity: 0.8; }

        /* Bottom bar */
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1.5rem;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .footer-copy {
          font-size: 12px;
          color: #555e7a;
        }
        .footer-bottom-links {
          display: flex;
          gap: 1.5rem;
        }
        .footer-bottom-links a {
          font-size: 12px;
          color: #555e7a;
          text-decoration: none;
          transition: color 0.15s;
        }
        .footer-bottom-links a:hover { color: #6c63ff; }

        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 520px) {
          .footer-grid { grid-template-columns: 1fr; }
          .footer-bottom { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-grid">

            {/* Brand */}
            <div>
              <a href="#" className="footer-brand-logo">
                <div className="footer-logo-icon">B</div>
                <span className="footer-logo-text">Blaze<span>Media</span></span>
              </a>
              <p className="footer-desc">
                Blaze Media is your long-term partner for web, mobile,
                e-commerce & CRM — combining creativity, strategy, and
                technology to help businesses grow and stand out.
              </p>

              <p className="footer-address">
                RV Technologies Softwares Pvt. Ltd. — C127, Ground Floor, Phase-8, Industrial Area, Sector 73, SAS Nagar (Mohali), Punjab 160059, India
              </p>
            </div>

            {/* Services */}
            <div>
              <p className="footer-col-title">Services</p>
              <ul className="footer-links">
                {services.map((s) => (
                  <li key={s}><a href="#">{s}</a></li>
                ))}
              </ul>
            </div>

            {/* CMS & E-commerce */}
            <div>
              <p className="footer-col-title">CMS & E-commerce</p>
              <ul className="footer-links">
                {cms.map((s) => (
                  <li key={s}><a href="#">{s}</a></li>
                ))}
              </ul>
            </div>

            {/* CRM & Automation */}
            <div>
              <p className="footer-col-title">CRM & Automation</p>
              <ul className="footer-links">
                {crm.map((s) => (
                  <li key={s}><a href="#">{s}</a></li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <p className="footer-col-title">Legal</p>
              <ul className="footer-links">
                {legal.map((s) => (
                  <li key={s}><a href="#">{s}</a></li>
                ))}
              </ul>
              <a href="mailto:hello@blazemedia.com" className="footer-email">
                hello@blazemedia.com
              </a>
            </div>

          </div>

          <div className="footer-bottom">
            <p className="footer-copy">
              © {new Date().getFullYear()} Blaze Media Agency. All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
              <a href="#">Cookie Settings</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}