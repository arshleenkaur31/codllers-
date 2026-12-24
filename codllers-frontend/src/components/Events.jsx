import React from 'react'
import { motion } from 'framer-motion'
import '../App.css'

const Events = () => {
  return (
    <section id="events" className="perks-techverse page-section">
      <h2 className="glow-text text-xl md:text-3xl lg:text-4xl px-4">Featured Event</h2>
      
      <div className="magical-event-container">
        <motion.div 
          className="magical-event-card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="magical-poster">
            <img src="/hogwarts.jpg" alt="Hogwarts Magic Event" />
          </div>
          
          <div className="magical-info">
            <span className="magical-hook">Magical Tech Experience</span>
            <h3 className="magical-title">Hogwarts School: Defense Against Dark Code</h3>
            
            <div className="magical-details">
              <div className="magical-detail-item">
                <span className="icon">🗓</span>
                <span>25 April 2026</span>
              </div>
              <div className="magical-detail-item">
                <span className="icon">📍</span>
                <span>Thoughtworks, Gurgaon</span>
              </div>
            </div>
            
            <p className="magical-description">
              "Get ready to explore the future of technology with a touch of Hogwarts magic. 
              The most magical tech event on Cyber Security & AI is here!"
            </p>
            
            <div className="magical-cta">
              <a 
                href="https://luma.com/zenob56k" 
                target="_blank" 
                rel="noopener noreferrer"
                className="magical-btn"
              >
                Register Now
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Events

