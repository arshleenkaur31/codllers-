import { useEffect, useState } from 'react';

const EasterEgg = () => {
  const [input, setInput] = useState([]);
  const konamiCode = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 
    'b', 'a'
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      setInput((prev) => {
        const newInput = [...prev, e.key];
        if (newInput.length > konamiCode.length) {
          newInput.shift();
        }
        return newInput;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (JSON.stringify(input) === JSON.stringify(konamiCode)) {
      document.body.classList.toggle('sketch-mode');
      
      // Visual feedback
      const msg = document.createElement('div');
      msg.innerText = document.body.classList.contains('sketch-mode') ? 'SKETCH MODE ACTIVATED' : 'SKETCH MODE DEACTIVATED';
      msg.style.position = 'fixed';
      msg.style.top = '50%';
      msg.style.left = '50%';
      msg.style.transform = 'translate(-50%, -50%)';
      msg.style.background = '#000';
      msg.style.color = '#ff0000';
      msg.style.padding = '2rem';
      msg.style.zIndex = '9999';
      msg.style.fontFamily = 'Mokoto';
      msg.style.fontSize = '2rem';
      msg.style.border = '2px solid #ff0000';
      document.body.appendChild(msg);

      setTimeout(() => {
        msg.remove();
        setInput([]); // Reset input
      }, 2000);
    }
  }, [input]);

  return null;
};

export default EasterEgg;
