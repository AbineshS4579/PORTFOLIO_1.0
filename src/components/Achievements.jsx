import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <h2 className="section-title">Achievements</h2>

      <div className="achievement-container">
        {portfolioData.achievements.map((ach, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="glass-card achievement-card"
          >
            <div className="achievement-icon-wrapper">
              <FaTrophy size={40} className="trophy-icon" />
            </div>
            <div className="achievement-content">
              <h3>{ach.title}</h3>
              <p>{ach.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
