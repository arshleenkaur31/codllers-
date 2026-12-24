import React from 'react'
import PageWrapper from '../components/PageWrapper'
import { motion } from 'framer-motion'
import '../App.css'

const partners = [
  {
    category: 'Community Partners',
    items: [
      { name: 'Ranchi Hacks', logo: '/Screenshot_20260412-223123.jpg' },
      { name: 'TechHelp4U', logo: '/Screenshot_20260412-223117.jpg' },
      { name: 'Altrixclub', logo: '/Screenshot_20260412-223129.jpg' },
      { name: 'ctrol+lol', logo: '/Screenshot_20260412-223104.jpg' },
    ]
  },
  {
    category: 'Sponsors',
    items: [
      { name: 'Squareboat', logo: '/Screenshot_20260412-223110.jpg' },
      { name: 'Blocktides', logo: '/blocktides_clean.png' },
    ]
  }
]

const PartnersPage = () => {
  return (
    <PageWrapper>
      <section className="partners-section">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <h1 className="main-heading glow-text">Partners</h1>
            <p style={{ color: '#888', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', fontFamily: 'Fira Code' }}>
              We're proud to collaborate with communities and organizations that share our passion for technology and innovation.
            </p>
          </motion.div>

          {partners.map((group, groupIdx) => (
            <div key={groupIdx} style={{ marginBottom: '5rem' }}>
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="partners-category-title glow-text"
              >
                {group.category}
              </motion.h2>

              <div className="partners-grid-layout">
                {group.items.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="partner-card-glass"
                  >
                    <div className="logo-display-box">
                      <img 
                        src={item.logo} 
                        alt={item.name} 
                        className={`partner-logo-img ${item.name === 'Ranchi Hacks' ? 'enlarge' : ''}`}
                      />
                    </div>
                    <h3 style={{ 
                      fontFamily: 'Mokoto', 
                      fontSize: 'clamp(1rem, 4vw, 1.3rem)', 
                      color: '#fff', 
                      margin: 0,
                      textAlign: 'center',
                      letterSpacing: '1px'
                    }}>
                      {item.name}
                    </h3>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageWrapper>
  )
}

export default PartnersPage
