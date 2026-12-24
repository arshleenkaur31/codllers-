import { motion } from 'framer-motion';
import { useState } from 'react';

const ContributionGraph = () => {
  // Generate dummy data resembling a year of contributions
  const weeks = 52;
  const days = 7;
  const [hoveredDay, setHoveredDay] = useState(null);

  // Mock events/milestones
  const milestones = {
    '10-4': { title: 'Hackathon Kickoff', type: 'major' },
    '15-2': { title: 'Workshop: AI', type: 'minor' },
    '20-5': { title: 'Coding Contest', type: 'major' },
    '5-1': { title: 'Community Meetup', type: 'minor' },
  };

  const getLevel = (week, day) => {
    // Randomize some "contributions" for visual effect
    const key = `${week}-${day}`;
    if (milestones[key]) return milestones[key].type === 'major' ? 4 : 2;
    return Math.random() > 0.8 ? 1 : 0;
  };

  const getColor = (level) => {
    switch(level) {
      case 4: return '#27c93f'; // Bright Green (Major Event)
      case 3: return '#239a3b';
      case 2: return '#196127';
      case 1: return '#0e4429'; // Dim Green
      default: return '#161b22'; // Empty Dark
    }
  };

  return (
    <section className="contribution-roadmap" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
      <h2 className="glow-text" style={{ fontFamily: 'Mokoto', marginBottom: '2rem', color: '#fff' }}>Event Roadmap</h2>
      
      <div className="graph-container" style={{ 
        display: 'inline-flex', 
        gap: '4px', 
        padding: '1rem', 
        background: '#0d1117', 
        borderRadius: '8px', 
        border: '1px solid #30363d',
        maxWidth: '100%',
        overflowX: 'auto'
      }}>
        {Array.from({ length: weeks }).map((_, w) => (
          <div key={w} className="week-col" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {Array.from({ length: days }).map((_, d) => {
              const level = getLevel(w, d);
              const isMilestone = milestones[`${w}-${d}`];
              
              return (
                <motion.div
                  key={`${w}-${d}`}
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '2px',
                    backgroundColor: getColor(level),
                    position: 'relative',
                  }}
                  whileHover={{ scale: 1.2, zIndex: 10 }}
                  onHoverStart={() => isMilestone && setHoveredDay(isMilestone)}
                  onHoverEnd={() => setHoveredDay(null)}
                >
                  {isMilestone && hoveredDay === isMilestone && (
                     <div style={{
                       position: 'absolute',
                       bottom: '150%',
                       left: '50%',
                       transform: 'translateX(-50%)',
                       background: '#333',
                       color: '#fff',
                       padding: '4px 8px',
                       borderRadius: '4px',
                       fontSize: '0.7rem',
                       whiteSpace: 'nowrap',
                       zIndex: 20,
                       pointerEvents: 'none',
                       border: '1px solid #555'
                     }}>
                       {isMilestone.title}
                     </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
      <p style={{ marginTop: '1rem', color: '#888', fontFamily: 'Fira Code', fontSize: '0.9rem' }}>
        Hover over <span style={{ color: '#27c93f' }}>green squares</span> to see passed & upcoming milestones.
      </p>
    </section>
  );
};

export default ContributionGraph;
