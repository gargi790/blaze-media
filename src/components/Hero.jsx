import "./Hero.css";
import heroVideo from "../assets/hero-video.mp4";

const Hero = () => {
  return (
    <section className="hero" id="home">

      {/* Background Video */}
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="hero-overlay"></div>

      {/* Hero Content */}
      <div className="hero-content">

        <div className="hero-badge">
           Trusted by 150+ Businesses Worldwide
        </div>

        <h1 className="hero-title">
          We Build Websites,
          <br />
          Stores & Brands That
          <br />
          <span>Grow Your Business</span>
        </h1>

        <p className="hero-description">
          Blaze Media designs and builds high-performing websites,
          powerful brands, and digital marketing systems that help
          businesses attract more customers and increase revenue.
        </p>
        
        <div className="hero-rating-title">
          TRUSTED BY GROWING BRANDS
        </div>


        <div className="hero-buttons">

          <a href="#contact" className="primary-btn">
            Start Your Project →
          </a>

          <a href="#services" className="secondary-btn">
            ▶ See Our Work
          </a>

        </div>

        <div className="hero-stats">

          <div className="stat-card">
            <h3>⭐ 4.9</h3>
            <p>Client Rating</p>
          </div>

          <div className="stat-card">
            <h3>150+</h3>
            <p>Projects Delivered</p>
          </div>

          <div className="stat-card">
            <h3>98%</h3>
            <p>Client Satisfaction</p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;