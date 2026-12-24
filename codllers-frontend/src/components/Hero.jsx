import { motion } from 'framer-motion';
import GitCommitTypewriter from './GitCommitTypewriter';
import MagneticButton from './MagneticButton';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="hero-split-screen">
      <div className="hero-container">
        {/* LEFT: Code Editor Interaction */}
        <div className="hero-editor-pane">
          <div className="editor-header">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
            <span className="editor-title">mission.jsx</span>
          </div>
          <div className="editor-content">
            <div className="line-numbers">
              {Array.from({ length: 6 }).map((_, i) => <span key={i}>{i + 1}</span>)}
            </div>
            <div className="code-area">
              <span className="code-keyword">import</span> <span className="code-var">Innovation</span> <span className="code-keyword">from</span> <span className="code-string">'./Future'</span>;
              <br/>
              <br/>
              <span className="code-keyword">function</span> <span className="code-func">Codllers</span>() {'{'}
              <br/>
              &nbsp;&nbsp;<span className="code-keyword">return</span> (
              <br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="code-comp">Solutions</span> 
              <br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;from=<span className="code-string">"Scribbles"</span>
              <br/>
              &nbsp;&nbsp;&nbsp;&nbsp;/&gt;
              <br/>
              &nbsp;&nbsp;);
              <br/>
              {'}'}
            </div>
          </div>
          <div className="hero-tagline-wrapper">
             <GitCommitTypewriter text="Turning scribbles into solutions" delay={1500} />
          </div>
          
          <div className="hero-cta-group">
             <MagneticButton className="primary-btn" onClick={() => navigate('/contact')}>
                Initialize Project
             </MagneticButton>
             <MagneticButton className="secondary-btn" onClick={() => navigate('/code-of-conduct')}>
                Read Documentation
             </MagneticButton>
          </div>
        </div>

        {/* RIGHT: Live Visual Preview */}
        <div className="hero-visual-pane">
           <motion.div 
             className="visual-card"
             initial={{ rotateY: -15, rotateX: 5 }}
             animate={{ 
               rotateY: [-15, 15, -15],
               rotateX: [5, -5, 5],
             }}
             transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
           >
             <div className="card-glass">
                <div className="glowing-orb"></div>
                <h1 className="glow-text">Codllers</h1>
                <p>Build. Break. Innovate.</p>
             </div>
           </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;