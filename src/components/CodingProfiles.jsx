import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTerminal, FaExternalLinkAlt } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { portfolioData } from '../data/portfolioData';

const getProfileIcon = (name) => {
  switch (name.toLowerCase()) {
    case 'github': return <FaGithub className="profile-card-icon github" />;
    case 'linkedin': return <FaLinkedin className="profile-card-icon linkedin" />;
    case 'leetcode': return <SiLeetcode className="profile-card-icon leetcode" />;
    case 'kattis': return <FaTerminal className="profile-card-icon kattis" />;
    default: return <FaTerminal className="profile-card-icon" />;
  }
};

export default function CodingProfiles() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="coding-profiles" className="section coding-profiles-section">
      <h2 className="section-title">Coding Profiles</h2>

      <motion.div 
        className="profiles-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {portfolioData.codingProfiles.map((profile) => (
          <motion.a
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            key={profile.name}
            variants={cardVariants}
            className="glass-card profile-card"
          >
            <div className="profile-card-header">
              {getProfileIcon(profile.name)}
              <FaExternalLinkAlt className="external-link-arrow" size={14} />
            </div>
            <div className="profile-card-body">
              <h3>{profile.name}</h3>
              <p className="profile-username">{profile.username}</p>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
