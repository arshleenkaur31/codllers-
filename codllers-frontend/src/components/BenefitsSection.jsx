// src/components/BenefitsSection.jsx

import React from 'react';
import { motion } from 'framer-motion';
import "../App.css";

// 🚨 UPDATED BENEFITS ARRAY WITH SPECIFIC ICONS 🚨
const benefits = [
  { 
    title: 'Skill Growth', 
    text: 'Work on real problems and level up your technical skills.',
    icon: '<path d="M12 2L2 22h20L12 2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>' // Example: Triangle for growth
  },
  { 
    title: 'Career Opportunities', 
    text: 'Get noticed by companies and fast-track your career.',
    icon: '<path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2m8 0V2m0 2v2m-6 0h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>' // Example: Briefcase/Suitcase
  },
  { 
    title: 'Flexible Schedule', 
    text: 'Participate remotely and on your own time.',
    icon: '<path d="M12 8V4M8 12H4M16 12h4M12 20v-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>' // Example: Clock
  },
  { 
    title: 'Community Support', 
    text: 'Join a peer community that helps you succeed.',
    icon: '<path d="M17 19H7A2 2 0 015 17V7a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2zM7 9h10m-10 4h6m-6 4h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>' // Example: Chat Bubble
  },
  { 
    title: 'Exclusive Rewards', 
    text: 'Compete for prizes, swag, internships, and recognition.',
    icon: '<path d="M20 12h-8m0 0l-4 4m4-4l-4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>' // Example: Gift/Present
  },
  { 
    title: 'Hands-On Workshops', 
    text: 'Access interactive sessions and tech workshops.',
    icon: '<path d="M10 20H4a2 2 0 01-2-2V6a2 2 0 012-2h16a2 2 0 012 2v6m-4-6h.01M16 12H8a4 4 0 00-4 4v4h16v-4a4 4 0 00-4-4z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>' // Example: Laptop/Screen
  },
];

const BenefitsSection = () => {
  return (
    <section id="benefits" className="perks-techverse page-section">
      <h2 className="gradient-heading">Benefits</h2>
      <div className="perks-grid-techverse">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            className="perk-card-techverse"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <div className="perk-icon" style={{ color: '#ff0000' }}>
              {/* 🚨 DANGEROUSLY SETTING INNER HTML 🚨 */}
              {/* This line is updated to dynamically render the icon */}
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" 
                   dangerouslySetInnerHTML={{ __html: b.icon }}></svg>
            </div>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BenefitsSection;