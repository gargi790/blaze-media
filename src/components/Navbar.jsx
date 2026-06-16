import { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scrolled ? "navbar active" : "navbar"}>
      <div className="nav-container">
        <a href="#" className="logo">
          <img src="/logo.svg" alt="BlazeMedia" className="logo-image" />
        </a>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <a href="#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>

          <a href="#portfolio" onClick={() => setMenuOpen(false)}>
            Portfolio
          </a>

          <a href="#industries" onClick={() => setMenuOpen(false)}>
            Industries
          </a>

          <a href="#testimonials" onClick={() => setMenuOpen(false)}>
            Reviews
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>

          <a
            href="#contact"
            className="mobile-btn"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
          </a>
        </nav>

        <a href="#contact" className="desktop-btn">
          Get Started
        </a>

        <div
          className={menuOpen ? "hamburger active" : "hamburger"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;