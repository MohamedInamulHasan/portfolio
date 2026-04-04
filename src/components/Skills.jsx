import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';
import { designSkills, developmentSkills } from '../data/config';

const SkillBar = ({ icon: Icon, textIcon, img, name, percentage, color, bg }) => {
    const renderIcon = () => {
        if (img) {
            // Square image upload type
            return <img src={img} alt={name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '6px' }} />;
        }
        if (Icon) {
            return <Icon size={32} />;
        }
        return <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{textIcon}</span>;
    };

    return (
        <div className="skill-row">
            <div className="skill-icon" style={{ background: bg || '#1e1e2e', color: color }}>
                {renderIcon()}
            </div>
            <div className="skill-content">
                <div className="skill-info">
                    <span className="skill-name">{name}</span>
                    <span className="skill-pct">{percentage}%</span>
                </div>
                <div className="skill-bar-bg">
                    <motion.div 
                        className="skill-bar-fill" 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                    />
                </div>
            </div>
        </div>
    );
};

const Skills = () => {
    return (
        <section className="skills-section container">
            <div className="skills-grid">
                
                {/* Design Skills Column */}
                <div className="skills-col">
                    <h2 className="skills-heading">Design Skills</h2>
                    <div className="skills-list">
                        {designSkills.map((skill) => (
                            <SkillBar key={skill.id} {...skill} />
                        ))}
                    </div>
                </div>

                {/* Development Skills Column */}
                <div className="skills-col">
                    <h2 className="skills-heading">Development Skills</h2>
                    <div className="skills-list">
                        {developmentSkills.map((skill) => (
                            <SkillBar key={skill.id} {...skill} />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Skills;
