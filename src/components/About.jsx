import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';
import './About.css';
import { personalInfo } from '../data/config';

const About = () => {
    return (
        <section className="about-section container" style={{ marginTop: '0rem', position: 'relative', zIndex: 40 }}>
            <motion.div 
                className="availability-pill about-pill"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div className="status-dot-wrapper">
                    <div className="status-dot"></div>
                </div>
                <span>About Me</span>
            </motion.div>

            <div className="about-grid">
                <motion.div 
                    className="about-col"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    <h2 style={{ whiteSpace: 'pre-line' }}>{personalInfo.aboutRole}</h2>
                    <p>{personalInfo.aboutDescription1}</p>
                </motion.div>

                <motion.div 
                    className="about-col"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <h2 style={{ whiteSpace: 'pre-line' }}>{personalInfo.aboutLocation}</h2>
                    <p>{personalInfo.aboutDescription2}</p>
                </motion.div>

                <motion.div 
                    className="about-col badge-col"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5, type: 'spring' }}
                >
                    <div className="rotating-badge-wrapper">
                        {/* Abstract background circle (CSS generated since we hit image quota limit) */}
                        <div className="abstract-bg-circle"></div>
                        
                        {/* Rotating purple circle */}
                        <div className="rotating-purple-container">
                            <motion.div 
                                className="rotating-purple-circle"
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                            >
                                <svg className="rotating-text-svg" viewBox="0 0 100 100">
                                    <path id="circlePath" fill="none" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"></path>
                                    <text>
                                        <textPath href="#circlePath" fill="white" fontSize="9.5" fontWeight="600" letterSpacing="1px" startOffset="0%">
                                            AMPLIFY YOUR IMPACT • ELEVATE YOUR IMPACT • 
                                        </textPath>
                                    </text>
                                </svg>
                            </motion.div>
                            <div className="center-arrow">
                                <ArrowUpRight size={24} color="#fff" weight="bold" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
