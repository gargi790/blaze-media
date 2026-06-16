import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">

      <div className="about-container">

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200"
            alt="About Blaze Media"
          />

          <div className="experience-card">
            <h2>10+</h2>
            <p>Years of Experience</p>
          </div>

        </div>

        <div className="about-content">

          <span>ABOUT US</span>

          <h2>
            Helping Businesses
            <br />
            Build Their Digital Future
          </h2>

          <p>
            At Blaze Media Agency, we combine creativity,
            strategy, and technology to deliver websites
            and marketing solutions that help businesses
            grow and stand out in a competitive market.
          </p>

          <div className="about-features">

            <div className="feature">
              <div className="check">✓</div>
              <div>
                <h4>Creative Web Design</h4>
                <p>Modern, responsive, and user-focused websites.</p>
              </div>
            </div>

            <div className="feature">
              <div className="check">✓</div>
              <div>
                <h4>SEO & Marketing</h4>
                <p>Strategies that increase traffic and conversions.</p>
              </div>
            </div>

            <div className="feature">
              <div className="check">✓</div>
              <div>
                <h4>Dedicated Support</h4>
                <p>Reliable guidance before and after launch.</p>
              </div>
            </div>

          </div>

          <a href="#contact" className="about-btn">
            Let's Work Together
          </a>

        </div>

      </div>

    </section>
  );
};

export default About;