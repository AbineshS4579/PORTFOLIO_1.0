import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const lineVariants = {
    hidden: { height: 0 },
    visible: { 
      height: '100%', 
      transition: { duration: 0.8, ease: 'easeInOut' } 
    }
  };

  const itemVariantsLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const itemVariantsRight = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const dotVariants = {
    hidden: { scale: 0 },
    visible: { scale: 1, transition: { duration: 0.4, delay: 0.2 } }
  };

  return (
    <section id="experience" className="section experience-section">
      <h2 className="section-title">Internship Experience</h2>

      <div className="timeline-container">
        <motion.div 
          className="timeline-line"
          variants={lineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        />

        {portfolioData.experience.map((exp, index) => {
          const isEven = index % 2 === 0;
          
          return (
            <div 
              key={index} 
              className={`timeline-item ${isEven ? 'left' : 'right'}`}
            >
              <motion.div 
                className="timeline-dot"
                variants={dotVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                <FaBriefcase />
              </motion.div>

              <motion.div 
                className="glass-card timeline-card"
                variants={isEven ? itemVariantsLeft : itemVariantsRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                <div className="timeline-card-header">
                  <h3>{exp.role}</h3>
                  <span className="company-badge">{exp.company}</span>
                </div>
                <div className="timeline-duration">
                  <FaCalendarAlt />
                  <span>{exp.duration}</span>
                </div>
                <ul className="timeline-details">
                  {exp.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
