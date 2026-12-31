import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaJava, FaGitAlt, FaGithub, FaCubes, FaDatabase, FaSyncAlt } from 'react-icons/fa';
import { SiC } from 'react-icons/si';
import { VscAzure } from 'react-icons/vsc';
import { portfolioData } from '../data/portfolioData';

const getIcon = (name) => {
  switch (name.toLowerCase()) {
    case 'java': return <FaJava className="skill-tag-icon" />;
    case 'oop': return <FaCubes className="skill-tag-icon" />;
    case 'c': return <SiC className="skill-tag-icon" />;
    case 'git': return <FaGitAlt className="skill-tag-icon" />;
    case 'github': return <FaGithub className="skill-tag-icon" />;
    case 'microsoft azure': return <VscAzure className="skill-tag-icon" />;
    case 'mysql': return <FaDatabase className="skill-tag-icon" />;
    default: return null;
  }
};

export default function Skills() {
  const groups = portfolioData.skills.groups || [];
  const usage = portfolioData.skills.usage || {};
  const [flipped, setFlipped] = useState({});

  const toggleCard = (skillName) => {
    setFlipped((prev) => ({
      ...prev,
      [skillName]: !prev[skillName],
    }));
  };

  return (
    <section id="skills" className="band band-wall">
      <div className="section-inner">
        <div className="stacked-heading band-header">
          <span className="heading-small">Technical</span>
          <h2 className="heading-big">SKILLS.</h2>
          <p className="skills-flip-hint">Click or tap any skill card to see where it is used in my project repos.</p>
        </div>

        <div className="skills-groups-grid">
          {groups.map((group, idx) => (
            <motion.div
              key={group.title}
              className="skill-group-plate"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <div className="skill-group-header">
                <span className="skill-group-index">0{idx + 1}</span>
                <h3>{group.title}</h3>
              </div>

              <div className="open-skills-grid">
                {group.items.map((skillName) => {
                  const isFlipped = Boolean(flipped[skillName]);
                  const detail = usage[skillName] || 'Listed in my portfolio skills.';

                  return (
                    <button
                      key={skillName}
                      type="button"
                      className={`power-card ${isFlipped ? 'is-flipped' : ''}`}
                      onClick={() => toggleCard(skillName)}
                      aria-pressed={isFlipped}
                    >
                      <span className="power-card-inner">
                        <span className="power-card-face power-card-front">
                          <span className="power-card-label">
                            {getIcon(skillName)}
                            <span className="open-skill-name">{skillName}</span>
                          </span>
                          <span className="power-card-cue" aria-hidden="true">
                            <FaSyncAlt size={11} />
                          </span>
                        </span>

                        <span className="power-card-face power-card-back">
                          <span className="power-card-back-title">{skillName}</span>
                          <span className="power-card-back-text">{detail}</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-statement-card"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.12 }}
        >
          <p>{portfolioData.skills.statement}</p>
        </motion.div>
      </div>
    </section>
  );
}
