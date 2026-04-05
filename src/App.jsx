import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import RecentWork from './components/RecentWork';
import Reels from './components/Reels';
import Projects from './components/Projects';
import Marquee from './components/Marquee';
import Education from './components/Education';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import ScrollToTop from './components/ScrollToTop';
import './index.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <div id="home"><Hero /></div>
      <div id="about"><About /></div>
      <div id="skills"><Skills /></div>
      <div id="services"><Services /></div>
      <RecentWork />
      <div id="reels"><Reels /></div>
      <div id="projects"><Projects /></div>
      <Marquee />
      <Education />
      <Testimonials />
      <div id="contact"><Contact /></div>
      <footer className="footer-strip">
        © 2026 Hasan. Designed & Developed with ❤️
      </footer>
      <ScrollToTop />
    </div>
  );
}

export default App;
