import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const Cursor = () => {
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 700 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Main Cursor Dot */}
      <motion.div
        className="custom-cursor"
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          translateX: cursorX,
          translateY: cursorY,
          x: '-50%',
          y: '-50%',
          width: hovered ? 30 : 12,
          height: hovered ? 30 : 12,
          backgroundColor: hovered ? 'rgba(255, 255, 255, 0.1)' : '#ff0000', // Red dot
          border: hovered ? '1px solid #ff0000' : 'none',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'difference',
        }}
      />
      {/* Constellation Logic can be added here later with canvas if needed, 
          but for now, a reactive cursor is a good start to the 'feel' */}
    </>
  );
};

export default Cursor;
