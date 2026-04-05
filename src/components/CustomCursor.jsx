import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import './CustomCursor.css';

const CustomCursor = () => {
  const [isText, setIsText] = useState(false);
  const [isInverted, setIsInverted] = useState(false);
  const [isPreview, setIsPreview] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 250 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target;
      const foundProject = !!target.closest('.project-card');
      setIsPreview(foundProject);

      const isTextField = 
        !foundProject && (
          target.tagName === 'H1' || 
          target.tagName === 'H2' || 
          target.tagName === 'H3' || 
          target.tagName === 'P' || 
          target.tagName === 'SPAN' || 
          target.tagName === 'A' || 
          target.closest('.marquee-item')
        );

      setIsText(!!isTextField);

      // Check if we are in a dark section to invert cursor
      const isDarkSection = target.closest('.marquee-section') || target.closest('.contact-section');
      setIsInverted(!!isDarkSection);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className={`custom-cursor ${isPreview ? 'preview-mode' : isText ? 'text-mode' : ''} ${isInverted ? 'inverted' : ''}`}
      style={{
        translateX: cursorXSpring,
        translateY: cursorYSpring,
      }}
    />
  );
};

export default CustomCursor;
