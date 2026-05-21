import React from 'react';
import '../style/Footer.css';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-column brand-column">
            <Link to="/" className="footer-logo">Botanical Brews</Link>
            <p className="footer-desc">
              Cultivating a deeper connection between the ritual of coffee
              and the rhythm of the natural world.
            </p>
            <div className="social-icons">
              <a href="#ig" aria-label="Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
              <a href="#tw" aria-label="Twitter"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg></a>
              <a href="#fb" aria-label="Facebook"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
            </div>
          </div>

          {/* Explore Column */}
          <div className="footer-column">
            <h3>Explore</h3>
            <div className="column-links">
              <Link to="/">Home</Link>
              <Link to="/menu">Menu</Link>
              <Link to="/our-story">Our Story</Link>
              <Link to="/brewing-art">Brewing Art</Link>
              <Link to="/sustainability">Sustainability</Link>
            </div>
          </div>

          {/* Company Column */}
          <div className="footer-column">
            <h3>Company</h3>
            <div className="column-links">
              <a href="#about">About Us</a>
              <a href="#careers">Careers</a>
              <a href="#press">Press Kit</a>
              <a href="#report">Sustainability Report</a>
            </div>
          </div>

          {/* Contact Column */}
          <div className="footer-column">
            <h3>Contact</h3>
            <div className="column-links">
              <a href="mailto:hello@botanicalbrews.com">hello@botanicalbrews.com</a>
              <a href="tel:+1234567890">+1 (234) 567-890</a>
              <p className="footer-address">
                123 Green Valley Rd,<br/>
                Portland, OR 97201
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p className="copyright">&copy; {new Date().getFullYear()} Botanical Brews. Earth-first artisanal roasting.</p>
          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
