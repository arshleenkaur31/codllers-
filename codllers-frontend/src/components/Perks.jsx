import React from 'react'
import { motion } from 'framer-motion'
import "../App.css"

const CertificateIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 7l-6.5 6.5-2.5-2.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9l-7-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const GoodiesIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 12l-8-8-8 8 8 8 8-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ConnectionIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.72M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.72-1.72" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ExperienceIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.5 19H21v-4.5a2.5 2.5 0 00-5 0V19zM6.5 19H3v-4.5a2.5 2.5 0 015 0V19zM12 17v-7.5a2.5 2.5 0 015 0V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 17v-7.5a2.5 2.5 0 00-5 0V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const MentorshipIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const RecognitionIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;

const perks = [
  { title: 'Certificate', text: 'Win exciting cash rewards & exclusive certificates.', icon: <CertificateIcon /> },
  { title: 'Goodies', text: 'Grab cool swags, gadgets & surprise gifts!', icon: <GoodiesIcon /> },
  { title: 'Connection', text: 'Network with innovators, mentors & industry leaders.', icon: <ConnectionIcon /> },
  { title: 'Experience', text: 'Gain real-world exposure through hands-on challenges.', icon: <ExperienceIcon /> },
  { title: 'Mentorship', text: 'Learn directly from experts who’ve built what you dream of.', icon: <MentorshipIcon /> },
  { title: 'Recognition', text: 'Get featured, celebrated & remembered for your innovation.', icon: <RecognitionIcon /> },
]

const Perks = () => {
  return (
    <section id="perks" className="perks-techverse page-section pt-20">
      <h2 className="gradient-heading glow-text">Perks</h2>
      <div className="perks-grid-techverse">
        {perks.map((p, i) => (
          <motion.div
            key={p.title}
            className="perk-card-techverse"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
          >
            <div className="perk-icon" style={{ color: '#ff0000' }}>{p.icon}</div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </motion.div>
        ))}
      </div>
      
    </section>
  )
}

export default Perks
