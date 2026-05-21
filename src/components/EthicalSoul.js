import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../style/EthicalSoul.css';
import ScrollReveal from './ScrollReveal';

const EthicalSoul = () => {
  const navigate = useNavigate();

  return (
    <section className="ethical-soul">
      <div className="ethical-container">
        
        <ScrollReveal animation="fade-right" duration={1400}>
          <div className="ethical-image-wrapper">
            <img src="/images/roastery.png" alt="Coffee Roastery" className="ethical-image" />
            <div className="ethical-badge">
              <h4 className="badge-title">100%</h4>
              <p className="badge-text">
                Sourced from regenerative<br/>
                farms that prioritize<br/>
                biodiversity and soil health.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-left" duration={1400}>
          <div className="ethical-content">
            <span className="section-subtitle">ROOTED IN EARTH</span>
            <h2 className="section-title-large">Where Botanical Craft<br/>Meets Ethical Soul</h2>
            <p className="ethical-desc">
              Founded on the belief that coffee should be a celebration of the environment, not a burden upon it. Every bean at Botanical Brews is traced back to its forest floor, ensuring our growers are supported and our ecosystems are preserved.
            </p>

            <ul className="ethical-list" style={{ listStyle: 'none' }}>
              {[
                "Zero-waste roasting process",
                "Plastic-free compostable packaging",
                "Fair-trade direct farmer relationships"
              ].map((text, idx) => (
                <ScrollReveal 
                  key={idx} 
                  animation="fade-up" 
                  delay={200 + idx * 150}
                  duration={800}
                >
                  <li style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="check-icon" style={{ marginRight: '10px' }}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    {text}
                  </li>
                </ScrollReveal>
              ))}
            </ul>

            <button className="btn-primary" onClick={() => navigate('/sustainability')} style={{ marginTop: '24px' }}>Learn About Our Growers</button>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default EthicalSoul;

