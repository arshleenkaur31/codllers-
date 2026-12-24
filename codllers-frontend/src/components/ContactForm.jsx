import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { API_BASE_URL } from '../utils/api';
import './Contact.css'; // Import the dedicated CSS

const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    experience: '',
    interest: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const toastId = toast.loading('Submitting form...');

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data=await response.json()

      if (response.ok) {
        toast.success('Successfully registered!', { id: toastId });
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          role: '',
          experience: '',
          interest: ''
        });
      } else {
        toast.error(data.error || 'Something went wrong.', { id: toastId });
      }
    } catch (error) {
      console.error('Submission error:', error);
      toast.error('Failed to connect to server. Is it running?', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      className="contact-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h2 className="glow-text" style={{ fontFamily: 'Mokoto', color: '#fff', textAlign: 'center', marginBottom: '1rem' }}>
        Join the <span style={{ color: '#ff4500' }}>Revolution</span>
      </h2>
      <p style={{ color: '#aaa', textAlign: 'center', marginBottom: '2rem' }}>
        Be a part of the next big thing in tech.
      </p>

      <form onSubmit={handleSubmit} className="contact-form-grid">
        <div className="form-group">
          <label className="form-label">Full Name <span>*</span></label>
          <input 
            type="text" 
            name="fullName"
            className="tech-input" 
            placeholder="John Doe"
            required
            value={formData.fullName}
            onChange={handleChange}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email Address <span>*</span></label>
          <input 
            type="email" 
            name="email"
            className="tech-input" 
            placeholder="john@example.com"
            required
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <input 
            type="tel" 
            name="phone"
            className="tech-input" 
            placeholder="+91 9876543210"
            value={formData.phone}
            onChange={handleChange}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label className="form-label">What describes you best? <span>*</span></label>
          <select 
            name="role"
            className="tech-select"
            required
            value={formData.role}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="" disabled>Select your role</option>
            <option value="student">Student</option>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="founder">Founder</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group full-width">
          <label className="form-label">Experience Level <span>*</span></label>
          <select 
            name="experience"
            className="tech-select"
            required
            value={formData.experience}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="" disabled>Select your experience</option>
            <option value="beginner">Beginner (0-1 years)</option>
            <option value="intermediate">Intermediate (1-3 years)</option>
            <option value="expert">Expert (3+ years)</option>
          </select>
        </div>

        <div className="form-group full-width">
          <label className="form-label">What interests you about Codllers?</label>
          <textarea 
            name="interest"
            className="tech-textarea"
            placeholder="Tell us what excites you about joining our community..."
            value={formData.interest}
            onChange={handleChange}
            disabled={loading}
          ></textarea>
        </div>

        <button type="submit" className="tech-btn-submit" disabled={loading} style={{ opacity: loading ? 0.7 : 1 }}>
          {loading ? 'Submitting...' : (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Register & Join Community
            </>
          )}
        </button>

      </form>
    </motion.div>
  );
};

export default ContactForm;
