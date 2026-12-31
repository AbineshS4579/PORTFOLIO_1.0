import React from 'react';
import { motion } from 'framer-motion';
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaTerminal,
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { FaXTwitter } from 'react-icons/fa6';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  return (
    <section id="contact" className="band band-shadow contact-section">
      <div className="section-inner">
        <div className="stacked-heading band-header">
          <span className="heading-small">Let's</span>
          <h2 className="heading-big">CONNECT.</h2>
        </div>
        <p className="contact-subtitle">
          I'm open to internship opportunities, projects, collaborations, and learning opportunities.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.55 }}
          className="contact-single-wrap"
        >
          <div className="glass-card info-card">
            <h3>Get In Touch</h3>

            <div className="info-items-grid">
              <div className="info-item">
                <div className="info-icon-wrapper">
                  <FaEnvelope />
                </div>
                <div className="info-details">
                  <h4>Email</h4>
                  <a href={`mailto:${portfolioData.personalInfo.email}`}>
                    {portfolioData.personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon-wrapper">
                  <FaPhoneAlt />
                </div>
                <div className="info-details">
                  <h4>Phone</h4>
                  <a href={`tel:${portfolioData.personalInfo.phone}`}>
                    {portfolioData.personalInfo.phone}
                  </a>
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

            <div className="contact-socials-block">
              <h4>Social Links</h4>
              <div className="contact-socials">
                <a
                  href={portfolioData.personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={18} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={portfolioData.personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub size={18} />
                  <span>GitHub</span>
                </a>
                <a
                  href={portfolioData.personalInfo.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                >
                  <SiLeetcode size={18} />
                  <span>LeetCode</span>
                </a>
                <a
                  href={portfolioData.personalInfo.socials.kattis}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kattis"
                >
                  <FaTerminal size={18} />
                  <span>Kattis</span>
                </a>
                <a
                  href={portfolioData.personalInfo.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                >
                  <FaXTwitter size={17} />
                  <span>X</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
