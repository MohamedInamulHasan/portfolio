import React from 'react';
import { motion } from 'framer-motion';
import { useTilt } from '../hooks/useTilt';
import './Education.css';
import { educationData } from '../data/config';

const EducationCard = ({ item, index }) => {
  const { rotateX, rotateY, handleMouseMove, handleMouseLeave } = useTilt();

  return (
    <motion.div 
      className="education-item"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ 
        rotateX, 
        rotateY,
        perspective: '1000px',
        transformStyle: 'preserve-3d'
      }}
    >
      <div className="edu-year">{item.year}</div>
      <div className="edu-content">
        <h3 className="edu-degree">{item.degree}</h3>
        <p className="edu-institution">{item.institution}</p>
        <p className="edu-desc">{item.description}</p>
      </div>
    </motion.div>
  );
};

const Education = () => {
  return (
    <section className="education-section container">
      <div className="education-header">
        <motion.div 
          className="availability-pill"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="status-dot-wrapper" style={{ background: 'transparent' }}>
            <div className="status-dot" style={{ background: '#ef4444' }}></div>
          </div>
          <span>My Skill & Educate</span>
        </motion.div>
        
        <motion.h2 
          className="education-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          My Skill & Education
        </motion.h2>
      </div>

      <div className="education-list">
        {educationData.map((item, index) => (
          <EducationCard key={index} item={item} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Education;
