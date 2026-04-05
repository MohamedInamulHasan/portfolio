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
                            <div className="status-dot" style={{ background: '#10b981' }}></div>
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
                <motion.div 
                    className="services-grid"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.15
                            }
                        }
                    }}
                >
                    {servicesData.map((service) => (
                        <motion.div 
                            key={service.id}
                            className={`service-card offset-${service.offset}`}
                            variants={{
                                hidden: { opacity: 0, x: -60 },
                                visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
                            }}
                        >
                            <div className="service-image-wrapper shine-effect">
                                <img src={service.image} alt={service.title} className="service-image" />
                            </div>
                            <h3 className="service-card-title">{service.title}</h3>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
