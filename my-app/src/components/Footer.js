import React from 'react';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        {/* Left Content */}
        <div className="footer-brand">
          <h2 className="footer-logo">Panto</h2>
          <p className="footer-desc">
            The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.
          </p>
          <p className="footer-copy">Copyright © 2021</p>
        </div>

        {/* Services */}
        <div className="footer-links">
          <h4>Services</h4>
          <ul>
            <li><a href="/">Email Marketing</a></li>
            <li><a href="/">Campaigns</a></li>
            <li><a href="/">Branding</a></li>
          </ul>
        </div>

        {/* Furniture */}
        <div className="footer-links">
          <h4>Furniture</h4>
          <ul>
            <li><a href="/">Beds</a></li>
            <li><a href="/">Chair</a></li>
            <li><a href="/">All</a></li>
          </ul>
        </div>

        {/* Follow Us */}
        <div className="footer-links">
          <h4>Follow Us</h4>
          <ul className="social-links">
            <li><a href="/"><i className="fab fa-facebook-f"></i> Facebook</a></li>
            <li><a href="/"><i className="fab fa-twitter"></i> Twitter</a></li>
            <li><a href="/"><i className="fab fa-instagram"></i> Instagram</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-terms">
          <a href="/">Terms & Conditions</a>
          <a href="/">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;