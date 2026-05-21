import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../style/OurStory.css';
import '../style/Collection.css';
import Footer from './Footer';
import ScrollReveal from './ScrollReveal';

const OurStory = () => {
  const navigate = useNavigate();

  return (
    <div className="our-story-page">
      
      {/* Hero Section */}
      <section className="story-hero">
        <ScrollReveal animation="fade-down" duration={1000}>
          <h1 className="page-main-title" style={{ fontSize: '64px', marginBottom: '20px', fontFamily: 'var(--font-heading)' }}>Our Story</h1>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" duration={1000} delay={150}>
          <span className="story-est">EST. 2014</span>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" duration={1000} delay={300}>
          <h2 className="story-title">A Journey Rooted in Nature</h2>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" duration={1000} delay={450}>
          <p className="story-subtitle">
            We believe coffee should be as pure as the earth it grows from. Our story is<br/>
            one of slow growth, ethical roots, and the pursuit of the perfect<br/>
            sustainable cup.
          </p>
        </ScrollReveal>
        <ScrollReveal animation="zoom-in" duration={1400} delay={600}>
          <div className="story-hero-img-container">
            <img src="/images/our_story_hero.png" alt="Cafe Interior" className="story-hero-img" />
          </div>
        </ScrollReveal>
      </section>

      {/* The First Bean */}
      <section className="story-section first-bean">
        <div className="story-content-container">
          <ScrollReveal animation="fade-right" duration={1200} className="story-img-left">
            <div style={{ width: '100%' }}>
              <img src="/images/our_story_beans.png" alt="Green Coffee Beans" className="story-framed-img" />
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fade-left" duration={1200} className="story-text-right">
            <div>
              <h2>The First Bean</h2>
              <p>
                It started in a small greenhouse in 2014. Our founders, inspired by the resilience of mountain-grown coffee, sought to bridge the gap between high-tech brewing and low-impact farming.
              </p>
              <p>
                We spent years travelling, right to the source, meeting farmers who treated their land as a legacy. The first bean we roasted wasn't just a product—it was a promise to respect the soil and the hands that tended it.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Rooted Values */}
      <section className="story-values">
        <ScrollReveal animation="fade-down" duration={1000}>
          <div className="values-header">
            <h2>Rooted Values</h2>
            <p>The core pillars that define Botanical Brews.</p>
          </div>
        </ScrollReveal>
        <div className="values-grid">
          <ScrollReveal animation="fade-up" delay={0} duration={1000} className="pastel-card card-green">
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div className="pastel-bg-circles"></div>
              <div className="pastel-card-content">
                <h3 className="pastel-card-title">Sustainability</h3>
                <p className="pastel-card-subtitle">Every bag is 100% compostable, and our roasting process is carbon-neutral, powered by the sun.</p>
              </div>
              <svg className="pastel-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9m9 9c1.66 0 3-4.03 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4.03-3-9s1.34-9 3-9m-9 9a9 9 0 0 1 9-9"/></svg>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={150} duration={1000} className="pastel-card card-pink">
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div className="pastel-bg-circles"></div>
              <div className="pastel-card-content">
                <h3 className="pastel-card-title">Community</h3>
                <p className="pastel-card-subtitle">We reinvest 10% of all profits into local reforestation projects and coffee-growing cooperatives.</p>
              </div>
              <svg className="pastel-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={300} duration={1000} className="pastel-card card-blue">
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div className="pastel-bg-circles"></div>
              <div className="pastel-card-content">
                <h3 className="pastel-card-title">Craft</h3>
                <p className="pastel-card-subtitle">Small-batch roasting ensures that the unique floral and earthy notes of every bean are preserved.</p>
              </div>
              <svg className="pastel-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* A Greener Future */}
      <section className="story-section greener-future">
        <div className="story-content-container reverse">
          <ScrollReveal animation="fade-right" duration={1200} className="story-text-left">
            <div>
              <h2>A Greener Future</h2>
              <p>
                Our story doesn't end with a cup of coffee. We are currently developing zero-waste cafes and pioneering regenerative agriculture techniques that actually heal the soil we use.
              </p>
              <button className="story-btn-dark" onClick={() => navigate('/sustainability')}>Join Our Mission ↗</button>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fade-left" duration={1200} className="story-img-right">
            <div style={{ width: '100%' }}>
              <img src="/images/our_story_roaster.png" alt="Green Roaster" className="story-framed-img" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Quote Section */}
      <section className="story-quote-section">
        <ScrollReveal animation="zoom-in" duration={1200}>
          <div className="quote-content">
            <span className="quote-mark">"</span>
            <p className="quote-text">
              We don't just roast beans. We cultivate experiences that reconnect people with the earth, one sip at a time.
            </p>
            <span className="quote-author">- ELENA VANCE, FOUNDER</span>
          </div>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default OurStory;

