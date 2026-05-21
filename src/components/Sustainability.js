import React from 'react';
import '../style/Sustainability.css';
import Footer from './Footer';
import ScrollReveal from './ScrollReveal';

const Sustainability = () => {
  return (
    <div className="sustainability-page">
      
      {/* Hero Section */}
      <section className="sus-hero">
        <ScrollReveal animation="fade-down" duration={1000}>
          <span className="sus-eyebrow">EARTH FIRST</span>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" duration={1000} delay={150}>
          <h1 className="sus-title">Cultivating a Greener Future</h1>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" duration={1000} delay={300}>
          <p className="sus-subtitle">
            Our commitment to sustainability isn't an afterthought—it's the foundation of everything we do, from bean to cup.
          </p>
        </ScrollReveal>
        <ScrollReveal animation="zoom-in" duration={1400} delay={500}>
          <div className="sus-hero-img-container">
            <img src="/images/cafe_plant.png" alt="Coffee Plant" className="sus-hero-img" />
          </div>
        </ScrollReveal>
      </section>

      {/* Pillars Section */}
      <section className="sus-pillars">
        <div className="pillars-grid">
          {[
            { num: "01", name: "Ethical Sourcing", desc: "We work directly with farmers who practice regenerative agriculture, ensuring fair wages and protecting biodiversity." },
            { num: "02", name: "Zero Waste", desc: "Our packaging is 100% compostable, and we are working towards eliminating single-use plastics in all our cafes." },
            { num: "03", name: "Carbon Neutral", desc: "We offset our carbon footprint by investing in reforestation projects and using renewable energy in our roasting facility." }
          ].map((item, idx) => (
            <ScrollReveal key={idx} animation="fade-up" delay={idx * 150} duration={1000}>
              <div className="pillar-card">
                <span className="pillar-num">{item.num}</span>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Deep Dive Section */}
      <section className="sus-section deep-dive">
        <div className="sus-content-container">
          <ScrollReveal animation="fade-right" duration={1200} className="sus-text-left">
            <div>
              <h2>The Full Circle</h2>
              <p>
                Sustainability is about more than just reducing harm; it's about active regeneration. We believe in giving back more than we take from the earth.
              </p>
              <p>
                Every cup of Botanical Brews supports agroforestry initiatives that restore soil health and provide habitats for local wildlife in coffee-growing regions.
              </p>
              <button className="sus-btn-outline">Read Our Report ↗</button>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fade-left" duration={1200} className="sus-img-right">
            <div style={{ width: '100%' }}>
              <img src="/images/cafe_beans.png" alt="Coffee Beans" className="sus-framed-img" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Quote Section */}
      <section className="sus-quote">
        <ScrollReveal animation="zoom-in" duration={1200}>
          <div className="quote-content">
            <span className="quote-mark">"</span>
            <p className="quote-text">
              We do not inherit the earth from our ancestors; we borrow it from our children.
            </p>
            <span className="quote-author">- NATIVE AMERICAN PROVERB</span>
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
};

export default Sustainability;

