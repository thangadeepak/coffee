import React from 'react';
import '../style/BrewingArt.css';
import Footer from './Footer';
import ScrollReveal from './ScrollReveal';

const BrewingArt = () => {
  return (
    <div className="brewing-art-page">
      
      {/* Hero Section */}
      <section className="brewing-hero">
        <ScrollReveal animation="fade-down" duration={1000}>
          <span className="brewing-eyebrow">MASTER THE RITUAL</span>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" duration={1000} delay={150}>
          <h1 className="brewing-title">The Art of Brewing</h1>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" duration={1000} delay={300}>
          <p className="brewing-subtitle">
            Brewing is not just a process; it's a dialogue with the bean. Discover the techniques to unlock the full potential of your coffee.
          </p>
        </ScrollReveal>
        <ScrollReveal animation="zoom-in" duration={1400} delay={500}>
          <div className="brewing-hero-img-container">
            <img src="/images/cafe_pourover.png" alt="Pour Over Coffee" className="brewing-hero-img" />
          </div>
        </ScrollReveal>
      </section>

      {/* The Core Elements */}
      <section className="brewing-section elements-section">
        <div className="brewing-content-container">
          <ScrollReveal animation="fade-right" duration={1200} className="brewing-text-left">
            <div>
              <h2>The Core Elements</h2>
              <p>
                To master the art, one must understand the variables. The ratio of coffee to water, the grind size, and the water temperature are the brushstrokes of your brew.
              </p>
              <div className="elements-grid">
                {[
                  { num: "01. The Grind", desc: "From coarse for French press to fine for espresso, consistency is key." },
                  { num: "02. The Water", desc: "Filtered water at 195°F–205°F ensures optimal extraction without burning." },
                  { num: "03. The Ratio", desc: "We recommend a starting ratio of 1:16 (coffee to water) for a balanced cup." }
                ].map((item, idx) => (
                  <ScrollReveal key={idx} animation="fade-up" delay={200 + idx * 150} duration={800}>
                    <div className="element-item">
                      <h3>{item.num}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fade-left" duration={1200} className="brewing-img-right">
            <div style={{ width: '100%' }}>
              <img src="/images/cafe_beans.png" alt="Coffee Beans" className="brewing-framed-img" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Brewing Methods */}
      <section className="brewing-methods">
        <ScrollReveal animation="fade-down" duration={1000}>
          <div className="methods-header">
            <h2>Choose Your Method</h2>
            <p>Different paths to the perfect extraction.</p>
          </div>
        </ScrollReveal>
        <div className="methods-grid">
          {[
            { num: "01", name: "Pour Over", desc: "Clean, clear, and complex. Highlights the bright, floral notes of our single-origin beans." },
            { num: "02", name: "French Press", desc: "Full-bodied and robust. The immersion method extracts rich oils and bold flavors." },
            { num: "03", name: "Espresso", desc: "Intense and concentrated. The foundation for lattes, cappuccinos, and pure enjoyment." }
          ].map((item, idx) => (
            <ScrollReveal key={idx} animation="fade-up" delay={idx * 200} duration={1000}>
              <div className="method-card">
                <span className="method-num">{item.num}</span>
                <div className="method-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                </div>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Quote or Call to Action */}
      <section className="brewing-quote">
        <ScrollReveal animation="zoom-in" duration={1200}>
          <div className="quote-content">
            <span className="quote-mark">"</span>
            <p className="quote-text">
              The perfect cup is the one that brings you a moment of peace in a busy world.
            </p>
            <span className="quote-author">- MASTER BREWER</span>
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
};

export default BrewingArt;

