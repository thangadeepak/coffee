import React from 'react';
import '../style/Home.css';
import Hero from './Hero';
import Collection from './Collection';
import SeasonalFavorites from './SeasonalFavorites';
import EthicalSoul from './EthicalSoul';
import Sanctuaries from './Sanctuaries';
import Footer from './Footer';

const Home = () => {
  return (
    <div className="home-container">
      <Hero />
      <Collection />
      <SeasonalFavorites />
      <EthicalSoul />
      <Sanctuaries />
      <Footer />
    </div>
  );
};

export default Home;
