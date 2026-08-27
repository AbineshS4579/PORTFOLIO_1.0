import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill out all required fields.');
      return;
    }
    setStatus('Thank you! Your message was submitted successfully (Demo Mode).');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus(''), 5000);
  };

  return (
    <section id="contact" className="section contact-section">
      <h2 className="section-title">Let's Connect</h2>
      <p className="contact-subtitle">
        I'm open to internship opportunities, projects, collaborations, and learning opportunities.
      </p>

      <div className="grid-2 contact-grid">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="contact-info-container"
        >
          <div className="glass-card info-card">
            <h3>Get In Touch</h3>
            
            <div className="info-item">
              <div className="info-icon-wrapper">
                <FaEnvelope />
              </div>
              <div className="info-details">
                <h4>Email</h4>
                <a href={`mailto:${portfolioData.personalInfo.email}`}>{portfolioData.personalInfo.email}</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <FaPhoneAlt />
              </div>
              <div className="info-details">
                <h4>Phone</h4>
                <a href={`tel:${portfolioData.personalInfo.phone}`}>{portfolioData.personalInfo.phone}</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <FaMapMarkerAlt />
              </div>
              <div className="info-details">
                <h4>Location</h4>
                <p>Salem, Tamil Nadu, India</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="contact-form-container"
        >
          <form className="glass-card contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
                placeholder="Your name"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  value={formData.subject} 
                  onChange={handleChange} 
                  placeholder="Collaboration opportunity"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea 
                id="message" 
                name="message" 
                rows="5"
                value={formData.message} 
                onChange={handleChange} 
                required 
                placeholder="Hi Abinesh, I would like to discuss..."
              />
            </div>

            <button type="submit" className="btn-primary form-submit-btn">
              <span>Send Message</span>
              <FaPaperPlane size={14} />
            </button>

            {status && (
              <p className={`form-status-message ${status.includes('successfully') ? 'success' : 'error'}`}>
                {status}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
