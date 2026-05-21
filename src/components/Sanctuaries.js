import React from 'react';
import '../style/Sanctuaries.css';
import ScrollReveal from './ScrollReveal';

const Sanctuaries = () => {
  return (
    <section className="sanctuaries">
      <ScrollReveal animation="fade-down">
        <div className="sanctuaries-header">
          <span className="section-subtitle">OUR SANCTUARIES</span>
          <h2 className="section-title">Experience the Calm</h2>
        </div>
      </ScrollReveal>

      <div className="bento-grid">
        <ScrollReveal animation="fade-right" duration={1200} className="bento-large">
          <div style={{ width: '100%', height: '100%' }}>
            <img src="/images/cafe_interior.png" alt="Cafe Interior" className="bento-img" />
          </div>
        </ScrollReveal>
        
        <div className="bento-right">
          <ScrollReveal animation="fade-down" duration={1000} delay={150} className="bento-wide">
            <div style={{ width: '100%', height: '100%' }}>
              <img src="/images/cafe_plant.png" alt="Cafe Plant" className="bento-img" />
            </div>
          </ScrollReveal>
          
          <div className="bento-bottom-row">
            <ScrollReveal animation="fade-up" duration={1000} delay={300} className="bento-small">
              <div style={{ width: '100%', height: '100%' }}>
                <img src="/images/cafe_pourover.png" alt="Pour Over Coffee" className="bento-img" />
              </div>
            </ScrollReveal>
            <ScrollReveal animation="fade-up" duration={1000} delay={450} className="bento-small">
              <div style={{ width: '100%', height: '100%' }}>
                <img src="/images/cafe_beans.png" alt="Coffee Beans" className="bento-img" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sanctuaries;

