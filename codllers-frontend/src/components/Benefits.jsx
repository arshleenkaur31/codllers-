import React from 'react';
import "../App.css";

const MagnifyingGlassDoodle = ({ color = '#FFEB3B', size = '100', strokeWidth = '3' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="45" cy="45" r="30" stroke={color} strokeWidth={strokeWidth} />
    <line x1="68" y1="68" x2="90" y2="90" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

const VRHeadsetDoodle = ({ color = '#00FFFF', size = '100', strokeWidth = '3' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="15" y="30" width="70" height="35" rx="8" stroke={color} strokeWidth={strokeWidth} />
    <circle cx="35" cy="47" r="10" stroke={color} strokeWidth={strokeWidth} />
    <circle cx="65" cy="47" r="10" stroke={color} strokeWidth={strokeWidth} />
    <path d="M15 40 L5 30 C0 20 0 10 10 5 L20 5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path d="M85 40 L95 30 C100 20 100 10 90 5 L80 5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

// Simple placeholder icons for each perk
const CertificateIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 7l-6.5 6.5-2.5-2.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9l-7-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const GoodiesIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 12l-8-8-8 8 8 8 8-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ConnectionIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.72M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.72-1.72" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ExperienceIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.5 19H21v-4.5a2.5 2.5 0 00-5 0V19zM6.5 19H3v-4.5a2.5 2.5 0 015 0V19zM12 17v-7.5a2.5 2.5 0 015 0V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 17v-7.5a2.5 2.5 0 00-5 0V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const MentorshipIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const RecognitionIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;


const Perks = () => {
  return (
    <section id="perks" className="perks-techverse">
      {/* Doodle Placement */}
        <div className="perks-doodle perks-doodle-magnifying-glass">
          <MagnifyingGlassDoodle size="120" color="#3bff93ff" strokeWidth="5.5" />
        </div>
        <div className="perks-doodle perks-doodle-vr-headset">
          <VRHeadsetDoodle size="120" color="#c98afdff" strokeWidth="5.5" />
        </div>
      <h2 className="gradient-heading glow-text">Perks & Benefits</h2>
      <div className="perks-grid-techverse">

        {/* Perk 1: Certificate */}
        <div className="perk-card-techverse">
          <div className="perk-icon icon-certificate"> {/* ADDED WRAPPER & CLASS */}
            <CertificateIcon />
          </div>
          <h3>Certificate</h3>
          <p>Win exciting cash rewards & exclusive certificates.</p>
        </div>

        {/* Perk 2: Goodies */}
        <div className="perk-card-techverse">
          <div className="perk-icon icon-goodies"> {/* ADDED WRAPPER & CLASS */}
            <GoodiesIcon />
          </div>
          <h3>Goodies</h3>
          <p>Grab cool swags, gadgets & surprise gifts!</p>
        </div>

        {/* Perk 3: Connection */}
        <div className="perk-card-techverse">
          <div className="perk-icon icon-connection"> {/* ADDED WRAPPER & CLASS */}
            <ConnectionIcon />
          </div>
          <h3>Connection</h3>
          <p>Network with innovators, mentors & industry leaders.</p>
        </div>

        {/* Perk 4: Experience */}
        <div className="perk-card-techverse">
          <div className="perk-icon icon-experience"> {/* ADDED WRAPPER & CLASS */}
            <ExperienceIcon />
          </div>
          <h3>Experience</h3>
          <p>Gain real-world exposure through hands-on challenges.</p>
        </div>

        {/* Perk 5: Mentorship */}
        <div className="perk-card-techverse">
          <div className="perk-icon icon-mentorship"> {/* ADDED WRAPPER & CLASS */}
            <MentorshipIcon />
          </div>
          <h3>Mentorship</h3>
          <p>Learn directly from experts who’ve built what you dream of.</p>
        </div>

        {/* Perk 6: Recognition */}
        <div className="perk-card-techverse">
          <div className="perk-icon icon-recognition"> {/* ADDED WRAPPER & CLASS */}
            <RecognitionIcon />
          </div>
          <h3>Recognition</h3>
           <p>Get featured, celebrated & remembered for your innovation.</p>
        </div>

      </div>
    </section>
  );
};

export default Perks;