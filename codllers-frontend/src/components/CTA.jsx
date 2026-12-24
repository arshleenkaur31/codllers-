import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion'
import "../App.css"; 
import { submitJoinRequest } from '../utils/api';
import { redirect, useNavigate } from 'react-router-dom';
import MagneticButton from './MagneticButton';

const CTA = () => {
  const shouldReduce = useReducedMotion()
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '', interest: '' })
  const [status, setStatus] = useState({ type: null, message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: null, message: '' })

    try {
      await submitJoinRequest(formData)
      setStatus({ type: 'success', message: 'Thank you! We\'ll get back to you soon.' })
      // Clear form and close modal after 2 seconds
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '', interest: '' })
        setShowModal(false)
        setStatus({ type: null, message: '' })
      }, 2000)
    } catch (error) {
      setStatus({ 
        type: 'error', 
        message: error.message || 'Failed to submit. Please try again.' 
      })
    } finally {
      setLoading(false)
    }
  }

  const navigate=useNavigate()
  return (
    <>
      <section className="cta-section">
        <div className="cta-card">
          <h2 className="glow-text">Where Code Meets Creativity?</h2>
          <p>
            It's a community for anyone who believes technology should be more than just functional it should be inspiring.
          </p>
          <MagneticButton 
            className="cta-button" 
            onClick={() => navigate("/contact")}
          >
            Join Codllers
          </MagneticButton>
        </div>
      </section>

      {/* Join Modal */}
      {showModal && (
        <div 
          className="modal-overlay" 
          onClick={() => !loading && setShowModal(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}
        >
          <motion.div
            className="modal-content"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              padding: '2rem',
              maxWidth: '500px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
          >
            <h2 style={{ marginBottom: '1rem', color: '#ff0000' }}>Join Codllers</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Area of Interest
                </label>
                <input
                  type="text"
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  disabled={loading}
                  placeholder="e.g., Web Development, AI/ML, etc."
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  disabled={loading}
                  rows={4}
                  placeholder="Tell us why you'd like to join..."
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '1rem',
                    resize: 'vertical',
                    fontFamily: 'inherit'
                  }}
                />
              </div>

              {status.message && (
                <div 
                  style={{ 
                    marginBottom: '1rem',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    backgroundColor: status.type === 'success' ? '#d1fae5' : '#fee2e2',
                    color: status.type === 'success' ? '#065f46' : '#991b1b'
                  }}
                >
                  {status.message}
                </div>
              )}

              <div style={{ display: 'flex', gap: '1rem' }}>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={shouldReduce || loading ? {} : { scale: 1.02 }}
                  whileTap={shouldReduce || loading ? {} : { scale: 0.98 }}
                  style={{
                    flex: 1,
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#ff0000',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    opacity: loading ? 0.7 : 1
                  }}
                >
                  {loading ? 'Submitting...' : 'Submit'}
                </motion.button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  disabled={loading}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#f3f4f6',
                    color: '#374151',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: loading ? 'not-allowed' : 'pointer'
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default CTA;