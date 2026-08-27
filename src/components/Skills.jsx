import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaJava, FaHtml5, FaCss3Alt, 
  FaGitAlt, FaGithub, FaCode, FaChevronRight 
} from 'react-icons/fa';
import { SiCplusplus, SiC } from 'react-icons/si';
import { VscAzure } from 'react-icons/vsc';
import { portfolioData } from '../data/portfolioData';

const getIcon = (name) => {
  switch (name.toLowerCase()) {
    case 'java': return <FaJava className="skill-icon java" />;
    case 'c++': return <SiCplusplus className="skill-icon cplusplus" />;
    case 'c': return <SiC className="skill-icon c" />;
    case 'html5': return <FaHtml5 className="skill-icon html" />;
    case 'css3': return <FaCss3Alt className="skill-icon css" />;
    case 'microsoft azure portal': return <VscAzure className="skill-icon azure" />;
    case 'git': return <FaGitAlt className="skill-icon git" />;
    case 'github': return <FaGithub className="skill-icon github" />;
    default: return <FaCode className="skill-icon" />;
  }
};

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const { programming, frontend, cloud, tools, interests } = portfolioData.skills;

  return (
    <section id="skills" className="section">
      <h2 className="section-title">My Skills</h2>

      <motion.div 
        className="grid-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Programming Languages Card */}
        <motion.div variants={cardVariants} className="glass-card skill-group-card">
          <h3>Programming</h3>
          <div className="skills-list">
            {programming && programming.map((skill) => (
              <div key={skill.name} className="skill-item">
                <div className="skill-detail">
                  {getIcon(skill.name)}
                  <span className="skill-name">{skill.name}</span>
                </div>
                {skill.level && (
                  <span className={`skill-level ${skill.level.toLowerCase()}`}>{skill.level}</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Frontend Card */}
        <motion.div variants={cardVariants} className="glass-card skill-group-card">
          <h3>Frontend</h3>
          <div className="skills-list">
            {frontend && frontend.map((skill) => (
              <div key={skill.name} className="skill-item">
                <div className="skill-detail">
                  {getIcon(skill.name)}
                  <span className="skill-name">{skill.name}</span>
                </div>
                {skill.level && (
                  <span className={`skill-level ${skill.level.toLowerCase()}`}>{skill.level}</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cloud Card */}
        <motion.div variants={cardVariants} className="glass-card skill-group-card">
          <h3>Cloud</h3>
          <div className="skills-list">
            {cloud && cloud.map((skill) => (
              <div key={skill.name} className="skill-item">
                <div className="skill-detail">
                  {getIcon(skill.name)}
                  <span className="skill-name">{skill.name}</span>
                </div>
                {skill.level && (
                  <span className={`skill-level ${skill.level.toLowerCase()}`}>{skill.level}</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tools Card */}
        <motion.div variants={cardVariants} className="glass-card skill-group-card">
          <h3>Tools & Dev</h3>
          <div className="skills-list">
            {tools && tools.map((skill) => (
              <div key={skill.name} className="skill-item">
                <div className="skill-detail">
                  {getIcon(skill.name)}
                  <span className="skill-name">{skill.name}</span>
                </div>
                {skill.level && (
                  <span className={`skill-level ${skill.level.toLowerCase()}`}>{skill.level}</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Areas of Interest Card */}
        <motion.div variants={cardVariants} className="glass-card skill-group-card areas-interest-card">
          <h3>Areas of Interest</h3>
          <div className="interests-grid">
            {interests && interests.map((interest) => (
              <div key={interest} className="interest-item">
                <FaChevronRight className="interest-arrow" />
                <span>{interest}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
