import React from 'react';
import { motion, useReducedMotion } from 'framer-motion'
import "../App.css";

//Code Tags Doodle Icon
const CodeTagsDoodle = () => (
    <svg className="code-tags-doodle" width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M25 60L5 50L25 40" stroke="#FFD700" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M75 40L95 50L75 60" stroke="#FFD700" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M35 25L65 75" stroke="#FFD700" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/>
    </svg>
);


//Rocket Doodle Icon
const RocketDoodle = () => (
    <svg className="rocket-doodle" width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Body */}
        <path d="M50 10L35 40H65L50 10Z" fill="#87CEEB" stroke="#4682B4" strokeWidth="3"/>
        <rect x="40" y="40" width="20" height="30" rx="5" fill="#87CEEB" stroke="#4682B4" strokeWidth="3"/>
        {/* Fins */}
        <path d="M60 45L75 55L60 70Z" fill="#FF4500" stroke="#CD3700" strokeWidth="3"/>
        <path d="M40 45L25 55L40 70Z" fill="#FF4500" stroke="#CD3700" strokeWidth="3"/>
        {/* Window */}
        <circle cx="50" cy="30" r="7" fill="#ADD8E6" stroke="#4682B4" strokeWidth="2"/>
        {/* Flame */}
        <path d="M45 70L50 85L55 70Z" fill="#FFD700" stroke="#FF8C00" strokeWidth="2"/>
        <path d="M48 70L50 80L52 70Z" fill="#FFA07A" stroke="#FF8C00" strokeWidth="1.5" opacity="0.8"/>
    </svg>
);

// SVG Icon Components (Doodle-style for the TechVerse theme)
const CodeChroniclesIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.72" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const CreativeMindsIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M2.5 12H21.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 2.5C15.866 2.5 19 6.52944 19 11.5C19 16.4706 15.866 20.5 12 20.5C8.13401 20.5 5 16.4706 5 11.5C5 6.52944 8.13401 2.5 12 2.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const CollabVerseIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 17l-4 4-4-4m8-10l-4-4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.5 10H15.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 12V2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);


import Scribble from './Scribble';

const About = () => {
    const shouldReduce = useReducedMotion()
    const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }

    return (
        <section id="about" className="about-techverse">
            {/* New: Rocket Doodle */}
            <div className="doodle-right-center" aria-hidden="true">
                <RocketDoodle />
            </div>

            <h2 className="about-title-techverse glow-text" style={{marginTop:"8rem"}}>About Us</h2>

            <motion.div className="main-content-techverse" initial={shouldReduce ? false : 'hidden'} whileInView={shouldReduce ? false : 'show'} viewport={{ once: true, amount: 0.15 }}>
                <motion.div className="text-card-techverse" variants={item}>
                    <p>
                        Codllers is more than an event organization; it's a movement for creators, innovators, and problem solvers. We believe that every big idea starts as small as a spark of curiosity, a late night project, or a 'crazy' hunch.
                    </p>
                    <p>
                        Through hands on hackathons, interactive workshops, and community events, we help people learn by doing, build with purpose, and connect with like minded innovators. At Codllers, we don't just talk about innovation; we turn it into reality.
                    </p>
                </motion.div>

            </motion.div>

            <motion.div className="stats-cards-techverse" style={{marginBottom:"8rem"}} initial={shouldReduce ? false : 'hidden'} whileInView={shouldReduce ? false : 'show'} viewport={{ once: true, amount: 0.1 }}>
                {[{
                    title: 'Code Chronicles', Icon: CodeChroniclesIcon, desc: 'hackathons & workshops built for creators.'
                },{
                    title: 'Creative Minds Network', Icon: CreativeMindsIcon, desc: 'innovators shaping the future.'
                },{
                    title: 'CollabVerse', Icon: CollabVerseIcon, desc: 'partners powering collaboration.'
                }].map((s, i) => (
                    <motion.div className="stat-card-techverse" key={s.title} variants={item} transition={{ delay: i * 0.08 }}>
                        <div className="stat-header">
                            <h4>{s.title}</h4>
                            <s.Icon />
                        </div>
                        <p className="stat-value">To Be Announced</p>
                        <p className="stat-desc">{s.desc}</p>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default About;