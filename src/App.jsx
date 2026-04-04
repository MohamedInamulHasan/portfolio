import React from 'react';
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
import ThemeToggle from './components/ThemeToggle';
import './index.css';

function App() {
  return (
    <div className="App">
      <ThemeToggle />
      <Hero />
      <About />
      <Skills />
      <Services />
      <RecentWork />
      <Reels />
      <Projects />
      <Marquee />
      <Education />
      <Testimonials />
      <Contact />
      <footer className="footer-strip">
        © 2026 Hasan. Designed & Developed with ❤️
      </footer>
    </div>
  );
}

export default App;
