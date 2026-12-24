import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const GitCommitTypewriter = ({ text, delay = 0 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let currentIndex = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (currentIndex <= text.length) {
          setDisplayedText(text.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(interval);
        }
      }, 50 + Math.random() * 30); // Random typing speed

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, delay]);

  // Cursor blink effect
  useEffect(() => {
    const blink = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(blink);
  }, []);

  return (
    <div style={{ fontFamily: 'Fira Code, monospace', fontSize: '1.2rem', color: '#a0a0a0' }}>
      <span style={{ color: '#deb887' }}>git commit</span>
      <span style={{ color: '#ffffff' }}> -m </span>
      <span style={{ color: '#98c379' }}>"</span>
      <span style={{ color: '#98c379' }}>{displayedText}</span>
      <span style={{ color: '#98c379' }}>"</span>
      <motion.span
        animate={{ opacity: showCursor ? 1 : 0 }}
        style={{ 
          display: 'inline-block', 
          width: '8px', 
          height: '1.2rem', 
          backgroundColor: '#ff0000', 
          marginLeft: '4px',
          verticalAlign: 'middle' 
        }}
      />
    </div>
  );
};

export default GitCommitTypewriter;
