import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-left">

          <span className="contact-tag">
            CONTACT US
          </span>

          <h2>
            Ready To Grow
            <br />
            Your Business?
          </h2>

          <p>
            Whether you need a new website, SEO strategy,
            branding, or digital marketing, our team is
            ready to help your business stand out online.
          </p>

          <div className="contact-info">

            <div className="info-box">
              <div className="icon">📞</div>
              <div>
                <h4>Call Us</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="info-box">
              <div className="icon">✉️</div>
              <div>
                <h4>Email</h4>
                <p>info@blazemediaagency.com</p>
              </div>
            </div>

            <div className="info-box">
              <div className="icon">📍</div>
              <div>
                <h4>Location</h4>
                <p>Your Business Address</p>
              </div>
            </div>

          </div>

        </div>

        <div className="contact-right">

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="text"
              placeholder="Phone Number"
            />

            <select>
              <option>Select Service</option>
              <option>Web Design</option>
              <option>Web Development</option>
              <option>SEO</option>
              <option>Branding</option>
              <option>Digital Marketing</option>
            </select>

            <textarea
              rows="5"
              placeholder="Tell us about your project..."
            ></textarea>

            <button type="submit">
              Get Free Consultation
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;