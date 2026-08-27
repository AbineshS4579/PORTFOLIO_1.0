import React from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaBuilding } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="certifications" className="section">
      <h2 className="section-title">Certifications</h2>

      <motion.div 
        className="grid-2 cert-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {portfolioData.certifications.map((cert, index) => (
          <motion.div 
            key={index} 
            variants={cardVariants}
            className="glass-card cert-card"
          >
            <div className="cert-icon-container">
              <FaAward size={32} className="cert-badge-icon" />
            </div>
            <div className="cert-info">
              <h3>{cert.title}</h3>
              <div className="cert-provider">
                <FaBuilding size={14} />
                <span>{cert.provider}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
