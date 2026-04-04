import React from 'react';
import { motion } from 'framer-motion';
import './RecentWork.css';

const RecentWork = () => {
    return (
        <section className="recent-work-section" id="work">
            <div className="container">
                <div className="recent-work-header">
                    <motion.div 
                        className="availability-pill"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{ marginBottom: '2rem' }}
                    >
                        <div className="status-dot-wrapper" style={{ background: 'transparent' }}>
                            <div className="status-dot" style={{ background: '#10b981' }}></div>
                        </div>
                        <span>Featured Projects</span>
                    </motion.div>
                    
                    <div className="giant-title-container">
                        <motion.h1 
                            className="giant-text text-left"
                            initial={{ opacity: 0, x: -100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            RECENT
                        </motion.h1>
                        <motion.h1 
                            className="giant-text text-right"
                            initial={{ opacity: 0, x: 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        >
                            WORK
                        </motion.h1>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RecentWork;
