import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import OurStory from './components/OurStory';
import BrewingArt from './components/BrewingArt';
import Sustainability from './components/Sustainability';
import Menu from './components/Menu';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <div className="global-background-pattern"></div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/brewing-art" element={<BrewingArt />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/menu" element={<Menu />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
