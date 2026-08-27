import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaAward } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="about" className="section">
      <h2 className="section-title">About Me</h2>

      <div className="grid-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="about-text-container"
        >
          <p className="about-paragraph">
            {portfolioData.personalInfo.aboutLong}
          </p>
          <div className="about-quick-facts">
            <div className="fact-item">
              <span className="fact-icon">🎓</span>
              <div>
                <h4>Focus</h4>
                <p>AI, Data Science & Web Tech</p>
              </div>
            </div>
            <div className="fact-item">
              <span className="fact-icon">💻</span>
              <div>
                <h4>Interests</h4>
                <p>Full-Stack Web Dev & REST APIs</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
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
    </section>
  );
}
