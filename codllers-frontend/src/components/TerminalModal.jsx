import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const TerminalModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'info', text: 'Welcome to Codllers Terminal v1.0.0' },
    { type: 'info', text: 'Type "/help" for available commands.' },
  ]);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  // Auto-scroll to bottom of terminal
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
        inputRef.current.focus();
    }
  }, [isOpen]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      const newHistory = [...history, { type: 'user', text: input }];

      if (cmd === '/help') {
        newHistory.push({ type: 'res', text: 'Available commands:' });
        newHistory.push({ type: 'res', text: '  /join    - Join the community' });
        newHistory.push({ type: 'res', text: '  /about   - Learn about us' });
        newHistory.push({ type: 'res', text: '  /clear   - Clear terminal' });
        newHistory.push({ type: 'res', text: '  /close   - Close terminal' });
      } else if (cmd === '/join') {
        newHistory.push({ type: 'res', text: 'Initiating join sequence...' });
        setTimeout(() => navigate('/contact'), 1000);
      } else if (cmd === '/about') {
        newHistory.push({ type: 'res', text: 'Navigating to About page...' });
        setTimeout(() => navigate('/about'), 500);
      } else if (cmd === '/clear') {
        setHistory([]);
        setInput('');
        return;
      } else if (cmd === '/close') {
        setIsOpen(false);
        setInput('');
        return;
      } else {
        newHistory.push({ type: 'error', text: `Command not found: ${cmd}` });
      }

      setHistory(newHistory);
      setInput('');
    }
  };

  return (
    <>
        {/* Minimized Trigger */}
        {!isOpen && (
            <motion.div 
                className="terminal-trigger"
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <span style={{ marginRight: '8px' }}>&gt;_</span> Terminal
            </motion.div>
        )}

        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    className="terminal-modal"
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                >
                    <div className="terminal-header">
                        <span>bash -- Codllers.exe</span>
                        <div className="terminal-controls">
                            <span className="close-btn" onClick={() => setIsOpen(false)}>x</span>
                        </div>
                    </div>
                    <div className="terminal-body" ref={scrollRef} onClick={() => inputRef.current?.focus()}>
                        {history.map((line, i) => (
                            <div key={i} className={`terminal-line ${line.type}`}>
                                {line.type === 'user' && <span className="prompt">$ </span>}
                                {line.text}
                            </div>
                        ))}
                        <div className="input-line">
                            <span className="prompt">$ </span>
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleCommand}
                                spellCheck="false"
                                autoComplete="off"
                            />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </>
  );
};

export default TerminalModal;
