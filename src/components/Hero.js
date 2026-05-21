import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../style/Hero.css';

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="hero">
      <div className="hero-background">
        <img src="/images/hero_bg.png" alt="Coffee leaves and beans" className="hero-bg-img" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <h1 className="hero-title">
          Crafted by Nature, <br/> <span className="italic">Brewed for You</span>
        </h1>
        <p className="hero-subtitle">
          Experience the soul of artisanal coffee, roasted in small batches<br/>
          with respect for the earth and the hands that harvest it.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => navigate('/menu')}>Explore Our Menu</button>
          <button className="btn-secondary">Find a Café</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
