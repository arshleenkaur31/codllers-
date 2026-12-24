import React, { useState } from 'react';

import { Link } from 'react-router-dom'


import "../App.css";
import { subscribeEmail } from '../utils/api';



const Footer = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState({ type: null, message: '' }) // 'success', 'error', or null
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setStatus({ type: 'error', message: 'Please enter your email address' })
      return
    }

    setLoading(true)
    setStatus({ type: null, message: '' })

    try {
      await subscribeEmail(email)
      setStatus({ type: 'success', message: 'Successfully subscribed.' })
      setEmail('') // Clear form on success
    } catch (error) {
      setStatus({ 
        type: 'error', 
        message: error.message || 'Failed to subscribe. Please try again.' 
      })
    } finally {
      setLoading(false)
    }
  }

  return (

    <footer className="footer-techverse">

      <div className="footer-container">

        <div className="footer-top">

          {/* Sitemap Column */}

          <div className="footer-column">

            <h3>Sitemap</h3>

            <ul>

              <li><a href="#">Home</a></li>

              <li><Link to="/" state={{ scrollTo: 'about' }}>About</Link></li>

              <li><Link to="/events">Events</Link></li>

              <li><Link to="/sponsors">Sponsors</Link></li>

              <li><Link to="/perks">Prizes</Link></li>

              <li><Link to="/code-of-conduct">Code of Conduct</Link></li>

            </ul>

          </div>



          {/* Follow Us Column */}

          <div className="footer-column">

            <h3>Follow Us</h3>

            <ul>

              <li><a href="https://www.instagram.com/codllers/">Instagram</a></li>

              <li><a href="https://x.com/codllers">Twitter</a></li>

              <li><a href="https://www.linkedin.com/company/codllers/">LinkedIn</a></li>

              <li><a href="https://github.com/codllers">Github</a></li>

              <li><a href="https://chat.whatsapp.com/BXwGQ7EePk79AayPvFf7PF?mode=ems_copy_t&fbclid=PAZXh0bgNhZW0CMTEAAacSh-1Sm235qX6YQNg85Ka2AxO7Sw9JWlztonv8mGqgtb6POVISU_tDfDILOA_aem_zoMzajABsxawlB12tJmong">WhatsApp</a></li>

            </ul>

          </div>



          {/* Subscribe Column */}

          <div className="footer-column">

            <h3>Subscribe</h3>

            <p>Subscribe for updates and announcements from Codllers!</p>

            <form className="subscribe-form" onSubmit={handleSubmit}>

              <input 
                type="email" 
                placeholder="example@gmail.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>

              {status.message && (
                <div 
                  className={`subscribe-message ${status.type === 'success' ? 'success' : 'error'}`}
                  style={{ 
                    marginTop: '8px', 
                    fontSize: '0.875rem',
                    color: status.type === 'success' ? '#4ade80' : '#ef4444'
                  }}
                >
                  {status.message}
                </div>
              )}

            </form>

          </div>

        </div>



        <div className="logo-container">

        <img

          src='Logo codllers.svg'

          alt="Codllers Logo"

          className="footer-logo"

        />

        <h1>CODLLERS</h1>

      </div>



        <div className="footer-bottom">

          <p>© 2026 Codllers</p>

          <p>All Rights Reserved</p>

        </div>

      </div>

    </footer>

  );

};



export default Footer;



