
import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Company Info */}
        <div className="footer-box">
          <Link to="/" className="footer-logo" aria-label="DriveEasy home">
            <img src="/driveeasy-logo.svg" alt="DriveEasy" />
          </Link>
          <p>
            Experience luxury and comfort with our premium
            car rental services. Find your perfect ride and
            enjoy every journey with us.
          </p>

          <div className="social-links">
            <a href="https://facebook.com">FB</a>
            <a href="https://instagram.com">IG</a>
            <a href="https://twitter.com">X</a>
            <a href="https://linkedin.com">IN</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/our-cars">Our Cars</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-box">
          <h3>Our Services</h3>
          <ul>
            <li><a href="#self-drive">Self Drive</a></li>
            <li><a href="#luxury">Luxury Cars</a></li>
            <li><a href="#airport">Airport Pickup</a></li>
            <li><a href="#wedding">Wedding Cars</a></li>
            <li><a href="#long-term">Long Term Rental</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-box">
          <h3>Contact Us</h3>
          <p>📍 Ahmedabad, Gujarat, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ hello@driveeasy.com</p>
          <p>🕒 Mon - Sun: 24/7</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 DriveEasy. All Rights Reserved.
        </p>
        <div>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

