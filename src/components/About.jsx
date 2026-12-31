import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaAward } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
  };

  const paragraphs =
    portfolioData.personalInfo.aboutParagraphs || [portfolioData.personalInfo.aboutLong];

  return (
    <section id="about" className="band band-shadow">
      <div className="section-inner">
        <div className="stacked-heading band-header">
          <span className="heading-small">About</span>
          <h2 className="heading-big">ME.</h2>
        </div>

        <div className="grid-2 about-grid">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="about-text-container"
          >
            {paragraphs.map((text, idx) => (
              <p key={idx} className="about-paragraph">
                {text}
              </p>
            ))}
          </motion.div>

          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="glass-card education-card"
          >
            <div className="education-header">
              <FaGraduationCap className="edu-icon" />
              <h3>Education</h3>
            </div>
            <div className="education-body">
              <h4 className="edu-degree">{portfolioData.personalInfo.degree}</h4>
              <p className="edu-college">{portfolioData.personalInfo.college}</p>

              <div className="edu-meta">
                <div className="edu-meta-item">
                  <FaCalendarAlt />
                  <span>{portfolioData.personalInfo.graduation}</span>
                </div>
                <div className="edu-meta-item highlight">
                  <FaAward />
                  <span>CGPA: {portfolioData.personalInfo.cgpa}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
