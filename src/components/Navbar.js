import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../style/Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Botanical Brews
        </Link>
        <div className="navbar-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/menu" className={`nav-link ${isActive('/menu') ? 'active' : ''}`}>Menu</Link>
          <Link to="/our-story" className={`nav-link ${isActive('/our-story') ? 'active' : ''}`}>Our Story</Link>
          <Link to="/brewing-art" className={`nav-link ${isActive('/brewing-art') ? 'active' : ''}`}>Brewing Art</Link>
          <Link to="/sustainability" className={`nav-link ${isActive('/sustainability') ? 'active' : ''}`}>Sustainability</Link>
        </div>
        <div className="navbar-actions">
          <button className="btn-order" onClick={() => navigate('/menu')}>Order Now</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

