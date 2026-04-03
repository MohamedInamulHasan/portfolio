import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import './Testimonials.css';
import { testimonials, stats } from '../data/config';

const AnimatedCounter = ({ from, to }) => {
  const [count, setCount] = useState(from);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = from;
      const end = to;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, from, to]);

  return <span ref={ref}>{count}</span>;
};

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextTestimonial = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <section className="testimonials-section container">
      <div className="testimonials-header">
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
          <span>My Testimonial</span>
        </motion.div>
        <motion.h2 
          className="testimonials-title"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.3
              }
            }
          }}
        >
          <motion.div 
            className="concentrate-line"
            variants={{
              hidden: { opacity: 0 },
              visible: { 
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
          >
            {"Worked With More than".split(' ').map((word, i) => (
              <motion.span
                key={i}
                style={{ display: 'inline-block', marginRight: '0.5rem' }}
                variants={{
                  hidden: { opacity: 0, x: -20, filter: 'blur(10px)', letterSpacing: '5px' },
                  visible: { 
                    opacity: 1, 
                    x: 0, 
                    filter: 'blur(0px)', 
                    letterSpacing: '-1px',
                    transition: { duration: 0.8, ease: "easeOut" }
                  }
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          <motion.div 
            className="concentrate-line"
            variants={{
              hidden: { opacity: 0 },
              visible: { 
                opacity: 1,
                transition: { staggerChildren: 0.1, delayChildren: 0.4 }
              }
            }}
          >
            <motion.span
              className="designed-counter gradient-text"
              variants={{
                hidden: { opacity: 0, x: -30, filter: 'blur(15px)', letterSpacing: '10px' },
                visible: { 
                  opacity: 1, 
                  x: 0, 
                  filter: 'blur(0px)', 
                  letterSpacing: '0px',
                  transition: { duration: 1, type: "spring", stiffness: 100 }
                }
              }}
            >
              <AnimatedCounter from={0} to={stats.globalClients} />+
            </motion.span>
            
            {"Global Clients!".split(' ').map((word, i) => (
              <motion.span
                key={i}
                style={{ display: 'inline-block', marginRight: '0.5rem' }}
                variants={{
                  hidden: { opacity: 0, x: -20, filter: 'blur(10px)', letterSpacing: '5px' },
                  visible: { 
                    opacity: 1, 
                    x: 0, 
                    filter: 'blur(0px)', 
                    letterSpacing: '-1px',
                    transition: { duration: 0.8, ease: "easeOut" }
                  }
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
        </motion.h2>
      </div>

      <div className="testimonials-slider-container">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.4 }
            }}
            className="testimonial-card"
          >
            <div className="testimonial-avatar-container">
              {/* Modern Corner Viewport Frame */}
              <div className="corner-frame-wrapper">
                <div className="corner-bracket top-left"></div>
                <div className="corner-bracket top-right"></div>
                <div className="corner-bracket bottom-left"></div>
                <div className="corner-bracket bottom-right"></div>
              </div>
              
              <div className="client-image-wrapper shine-effect">
                <img src={testimonials[index].image} alt={testimonials[index].name} />
              </div>
            </div>
            <p className="testimonial-quote">
              "
              {testimonials[index].quote.split(' ').map((word, i) => (
                <motion.span 
                  key={i}
                  whileHover={{ 
                    fontWeight: 700, 
                    color: 'var(--text-primary)',
                    scale: 1.1
                  }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'inline-block', marginRight: '0.3em', transition: 'font-weight 0.2s ease, color 0.2s ease' }}
                >
                  {word}
                </motion.span>
              ))}
              "
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="slider-nav">
          <button className="nav-btn prev" onClick={prevTestimonial}>
            <FiArrowLeft />
          </button>
          <div className="nav-btn-right-wrapper">
            <button className="nav-btn next" onClick={nextTestimonial}>
              <FiArrowRight />
            </button>
            <svg className="nav-progress-svg" viewBox="0 0 100 100">
              <circle className="progress-bg" cx="50" cy="50" r="45" />
              <motion.circle 
                className="progress-fill" 
                cx="50" cy="50" r="45" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: (index + 1) / testimonials.length }}
                transition={{ duration: 0.5 }}
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
