import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useCountUp } from 'react-countup';
import { TypeAnimation } from 'react-type-animation';
import './Hero.css';
import { personalInfo, stats } from '../data/config';

const Counter = () => {
  useCountUp({ ref: 'counter', end: stats.projectsDone, duration: 2.5, delay: 1.5 });
  return <span id="counter" />;
};

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg-circle"></div>
      
      <div className="hero-container container">
        {/* Left Column: Availability & Title */}
        <div className="left-content">
          <motion.div 
            className="availability-pill"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <div className="status-dot-wrapper">
              <div className="status-dot"></div>
            </div>
            <span>{personalInfo.availability}</span>
          </motion.div>

          <div className="hero-title-wrapper">
            <motion.span 
              className="hero-title-prefix italic-serif"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              I AM
            </motion.span>
            
            <h1 className="hero-title italic-serif">
              <TypeAnimation 
                key="role-anim-vfinal"
                sequence={['DEVELOPER', 2000, 'HASAN', 2000, 'EDITOR', 2000]} 
                wrapper="span" 
                cursor={true} 
                repeat={Infinity} 
              />
            </h1>
          </div>
        </div>

        {/* Center: Character & Floating Badges */}
        <div className="hero-character-wrapper">
          <motion.img 
            src={personalInfo.characterImage} 
            alt={personalInfo.name} 
            className="hero-character"
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />

          {/* Floating Badges */}
          <motion.div 
            className="badge badge-ux"
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6, type: "spring" }}
          >
            <div className="badge-dot"></div> {personalInfo.badge1}
          </motion.div>

          <motion.div 
            className="badge badge-web"
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6, type: "spring" }}
          >
            <div className="badge-dot"></div> {personalInfo.badge2}
          </motion.div>
        </div>

        {/* Right Column: Stats & Description */}
        <div className="right-content">
          <motion.div 
            className="stats-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            <div className="stats-number gradient-text">
              <Counter key="final-counter" />+
            </div>
            <div className="stats-label italic-serif">PROJECT <br /> DONE</div>
          </motion.div>

          <motion.p 
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 0.8 }}
          >
            {personalInfo.bio}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
