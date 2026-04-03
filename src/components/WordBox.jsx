import React from 'react';
import './WordBox.css';

const WordBox = ({ text, className = "" }) => {
  if (!text) return null;

  // Split text into words and preserve spaces
  const words = text.split(' ');

  return (
    <span className={`word-box-container ${className}`}>
      {words.map((word, index) => (
        <span key={index} className="word-item">
          {word}{index !== words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
};

export default WordBox;
