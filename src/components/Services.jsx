import React from 'react';
import { motion } from 'framer-motion';
import './Services.css';
import { servicesData } from '../data/config';

const Services = () => {

    return (
        <section className="services-section" id="services">
            <div className="container">
                {/* Header section closely matching the image */}
                <div className="services-header">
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
                        <span>My Services</span>
                    </motion.div>
                    
                    <motion.h2 
                        className="services-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        My Quality Services
                    </motion.h2>
                </div>

                {/* Staggered Grid Layout */}
                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <motion.div 
                            key={service.id}
                            className={`service-card offset-${service.offset}`}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.8, delay: index * 0.4 }}
                        >
                            <div className="service-image-wrapper shine-effect">
                                <img src={service.image} alt={service.title} className="service-image" />
                            </div>
                            <h3 className="service-card-title">{service.title}</h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
