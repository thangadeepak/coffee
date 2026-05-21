import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../style/Collection.css';
import ScrollReveal from './ScrollReveal';

const collections = [
  {
    id: 1,
    title: 'Espresso',
    subtitle: 'Intense & Bold',
    icon: '/images/icon_espresso_3d.png',
    colorClass: 'card-purple'
  },
  {
    id: 2,
    title: 'Cold Brew',
    subtitle: 'Smooth & Chilled',
    icon: '/images/icon_coldbrew_3d.png',
    colorClass: 'card-blue'
  },
  {
    id: 3,
    title: 'Desserts',
    subtitle: 'Sweet Treats',
    icon: '/images/icon_dessert_3d.png',
    colorClass: 'card-pink'
  },
  {
    id: 4,
    title: 'Specials',
    subtitle: 'Seasonal',
    icon: '/images/icon_special_3d.png',
    colorClass: 'card-green'
  }
];

const Collection = () => {
  const navigate = useNavigate();

  return (
    <section className="collection">
      <ScrollReveal animation="fade-down">
        <div className="collection-header">
          <span className="section-subtitle">THE MENU</span>
          <h2 className="section-title">Explore Our Selection</h2>
        </div>
      </ScrollReveal>
      
      <div className="pastel-collection-grid">
        {collections.map((item, index) => (
          <ScrollReveal 
            key={item.id} 
            animation="fade-up" 
            delay={index * 150}
          >
            <div 
              className={`pastel-card ${item.colorClass}`}
              onClick={() => navigate('/menu', { state: { category: item.title.toLowerCase().replace(' ', '') } })}
            >
              <div className="pastel-bg-circles"></div>
              <div className="pastel-card-content">
                <h3 className="pastel-card-title">{item.title}</h3>
                <p className="pastel-card-subtitle">{item.subtitle}</p>
              </div>
              <img src={item.icon} alt={item.title} className="pastel-card-icon" />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default Collection;

