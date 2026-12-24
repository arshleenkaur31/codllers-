import { motion } from 'framer-motion';

const Scribble = ({ type = 'underline', color = '#ff0000', className = '', delay = 0 }) => {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay, type: 'spring', duration: 1.5, bounce: 0 },
        opacity: { delay, duration: 0.01 }
      }
    }
  };

  if (type === 'underline') {
    return (
      <svg className={className} width="100%" height="20" viewBox="0 0 200 20" fill="none" style={{ overflow: 'visible' }}>
        <motion.path
          d="M5 15 Q 50 5, 95 12 T 195 10"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          fill="transparent"
          variants={draw}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        />
      </svg>
    );
  }

  if (type === 'circle') {
    return (
      <svg className={className} width="100" height="100" viewBox="0 0 100 100" fill="none" style={{ overflow: 'visible' }}>
        <motion.path
          d="M20 50 A 30 30 0 1 1 80 50 A 30 30 0 1 1 20 50" // Roughly circular
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          fill="transparent"
          variants={draw}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        />
      </svg>
    );
  }

  return null;
};

export default Scribble;
