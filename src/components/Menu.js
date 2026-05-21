import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import '../style/Menu.css';
import Footer from './Footer';
import ScrollReveal from './ScrollReveal';

const Menu = () => {
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState(() => {
    // If navigated from Collection or SeasonalFavorites, pre-select that category
    return location.state?.category || 'all';
  });

  const menuItems = [
    {
      id: 1,
      name: 'Lavender Latte',
      category: 'espresso',
      price: '₹280',
      description: 'Espresso with steamed milk and a hint of lavender syrup.',
      image: '/images/latte_lavender.png'
    },
    {
      id: 2,
      name: 'Rose Mocha',
      category: 'espresso',
      price: '₹320',
      description: 'Rich chocolate and espresso with a delicate rose aroma.',
      image: '/images/mocha_rose.png'
    },
    {
      id: 3,
      name: 'Pine Cold Brew',
      category: 'coldbrew',
      price: '₹260',
      description: 'Slow-steeped cold brew with a refreshing pine twist.',
      image: '/images/cold_brew_pine.png'
    },
    {
      id: 4,
      name: 'Classic Pourover',
      category: 'specials',
      price: '₹240',
      description: 'Hand-crafted pourover using our seasonal single-origin beans.',
      image: '/images/cafe_pourover.png'
    },
    {
      id: 5,
      name: 'Artisanal Cappuccino',
      category: 'espresso',
      price: '₹250',
      description: 'Perfectly balanced espresso with thick, velvety foam.',
      image: '/images/cappuccino.png'
    },
    {
      id: 6,
      name: 'Swirl Iced Coffee',
      category: 'coldbrew',
      price: '₹270',
      description: 'Chilled coffee with a beautiful swirl of fresh milk.',
      image: '/images/iced_coffee.png'
    },
    {
      id: 7,
      name: 'Vanilla Bean Latte',
      category: 'espresso',
      price: '₹290',
      description: 'Our signature espresso with Madagascar vanilla bean syrup.',
      image: '/images/latte_lavender.png'
    },
    {
      id: 8,
      name: 'Dark Chocolate Mocha',
      category: 'espresso',
      price: '₹310',
      description: 'Rich dark chocolate melted into espresso and steamed milk.',
      image: '/images/mocha_rose.png'
    },
    {
      id: 9,
      name: 'Nitro Cold Brew',
      category: 'coldbrew',
      price: '₹280',
      description: 'Cold brew infused with nitrogen for a rich, creamy head.',
      image: '/images/iced_coffee.png'
    },
    {
      id: 10,
      name: 'Chemex For Two',
      category: 'specials',
      price: '₹420',
      description: 'Perfectly balanced brew shared between two people.',
      image: '/images/cafe_pourover.png'
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="menu-page">
      <section className="menu-hero">
        <ScrollReveal animation="fade-down" duration={1000}>
          <span className="menu-eyebrow">OUR OFFERINGS</span>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" duration={1000} delay={150}>
          <h1 className="menu-title">Explore Our Menu</h1>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" duration={1000} delay={300}>
          <p className="menu-subtitle">
            Carefully crafted beverages made from sustainably sourced beans.
          </p>
        </ScrollReveal>
      </section>

      <ScrollReveal animation="fade-down" duration={1000} delay={450}>
        <section className="menu-categories">
          <div className="categories-container">
            <button 
              className={`cat-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All
            </button>
            <button 
              className={`cat-btn ${activeCategory === 'espresso' ? 'active' : ''}`}
              onClick={() => setActiveCategory('espresso')}
            >
              Espresso
            </button>
            <button 
              className={`cat-btn ${activeCategory === 'coldbrew' ? 'active' : ''}`}
              onClick={() => setActiveCategory('coldbrew')}
            >
              Cold Brew
            </button>
            <button 
              className={`cat-btn ${activeCategory === 'specials' ? 'active' : ''}`}
              onClick={() => setActiveCategory('specials')}
            >
              Specials
            </button>
          </div>
        </section>
      </ScrollReveal>

      <section className="menu-grid-section">
        <div className="menu-grid">
          {filteredItems.map((item, index) => (
            <ScrollReveal 
              key={item.id} 
              animation="fade-up" 
              delay={(index % 3) * 100}
              duration={800}
            >
              <div className="menu-card">
                <div className="menu-card-img-container">
                  <img src={item.image} alt={item.name} className="menu-card-img" />
                  <span className="menu-card-price">{item.price}</span>
                </div>
                <div className="menu-card-content">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <button className="menu-add-btn">Add to Order +</button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Menu;

