import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiTwitter, FiDribbble, FiInstagram, FiArrowUp } from 'react-icons/fi';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="contact-section">
      <div className="contact-container container">
        <div className="contact-content-grid">
          
          {/* Left Side: Text and Contact Info */}
          <div className="contact-info-col">
            <motion.div 
              className="availability-pill light-pill"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="status-dot-wrapper">
                <div className="status-dot"></div>
              </div>
              <span>Contact Me</span>
            </motion.div>

            <motion.div
              className="contact-text-content"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="contact-main-heading">
                LET'S CONTACT <br /> WITH ME 👋
              </h1>
              
              <h3 className="contact-sub-heading">
                Don't be afraid man ! <br /> say hello
              </h3>
              
              <p className="contact-desc">
                Great! We're excited to hear from you and let's start something special togerter. call us for any inquery.
              </p>
            </motion.div>

            <motion.div 
              className="contact-details-list"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <a href="tel:+48000929065" className="detail-link">+48 000 929 065</a>
              <a href="mailto:hellogeroz@gmail.com" className="detail-link">hellogeroz@gmail.com</a>
              <span className="detail-link disable-hover">Warne Park Street, FL 33157, New York</span>
            </motion.div>
          </div>

          {/* Right Side: Contact Form & Socials */}
          <motion.div 
            className="contact-form-col"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="form-heading">Fill form to Contact Me</h2>
            
            <form onSubmit={handleSubmit} className="premium-form light-mode-form">
              <div className="form-row-2">
                <div className="form-group underline-group">
                  <input 
                    type="text" 
                    name="name" 
                    placeholder="Name *" 
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group underline-group">
                  <input 
                    type="email" 
                    name="email" 
                    placeholder="Email *" 
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group underline-group">
                  <input 
                    type="tel" 
                    name="phone" 
                    placeholder="Phone *" 
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group underline-group">
                  <input 
                    type="text" 
                    name="subject" 
                    placeholder="Subject *" 
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group underline-group textarea-group">
                <textarea 
                  name="message" 
                  rows="3" 
                  placeholder="Your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="submit-row">
                <button type="submit" className={`send-btn ${sent ? 'sent' : ''}`}>
                  {sent ? 'Sent!' : 'Send Message'}
                </button>
              </div>
            </form>

            <div className="socials-footer-area">
              <div className="socials-wrapper">
                <h4>Follow Me</h4>
                <div className="social-links-row">
                  <a href="#" className="social-circle-link"><FiFacebook /></a>
                  <a href="#" className="social-circle-link"><FiTwitter /></a>
                  <a href="#" className="social-circle-link"><FiDribbble /></a>
                  <a href="#" className="social-circle-link"><FiInstagram /></a>
                </div>
              </div>
              
              <button className="scroll-top-btn" onClick={scrollToTop}>
                <FiArrowUp />
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
