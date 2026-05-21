import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../style/SeasonalFavorites.css';
import ScrollReveal from './ScrollReveal';

const seasonalDrinks = [
  {
    id: 1,
    title: 'Lavender Honey Oat Latte',
    description: 'Floral sweetness meets creamy, sustainable oat milk.',
    image: '/images/latte_lavender.png',
    badge: 'Limited Edition',
    category: 'espresso'
  },
  {
    id: 2,
    title: 'Forest Pine Cold Brew',
    description: '12-hour steeped coffee with hints of evergreen and cedar.',
    image: '/images/cold_brew_pine.png',
    category: 'coldbrew'
  },
  {
    id: 3,
    title: 'Rose-Infused Mocha',
    description: 'Rich bittersweet cocoa balanced with delicate rosewater essence.',
    image: '/images/mocha_rose.png',
    category: 'espresso'
  }
];

const SeasonalFavorites = () => {
  const navigate = useNavigate();

  return (
    <section className="seasonal">
      <ScrollReveal animation="fade-down">
        <div className="seasonal-header">
          <div>
            <span className="section-subtitle">SEASONAL FAVORITES</span>
            <h2 className="section-title">Signature Botanical Infusions</h2>
          </div>
          <button onClick={() => navigate('/menu')} className="see-all-link" style={{ background: 'none', border: 'none', font: 'inherit', cursor: 'pointer' }}>See all signatures</button>
        </div>
      </ScrollReveal>
      
      <div className="seasonal-grid">
        {seasonalDrinks.map((drink, index) => (
          <ScrollReveal 
            key={drink.id} 
            animation="fade-up" 
            delay={index * 200}
          >
            <div 
              className="seasonal-card"
              onClick={() => navigate('/menu', { state: { category: drink.category } })}
              style={{ cursor: 'pointer' }}
            >
              <div className="card-image-container">
                <img src={drink.image} alt={drink.title} className="card-image" />
                {drink.badge && (
                  <span className="card-badge">{drink.badge}</span>
                )}
              </div>
              <div className="card-content">
                <h3 className="card-title-large">{drink.title}</h3>
                <p className="card-desc">{drink.description}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default SeasonalFavorites;

