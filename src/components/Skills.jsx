import React, { useState } from 'react';
import javaLogo from 'devicon/icons/java/java-original.svg';
import cLogo from 'devicon/icons/c/c-original.svg';
import gitLogo from 'devicon/icons/git/git-original.svg';
import githubLogo from 'devicon/icons/github/github-original.svg';
import azureLogo from 'devicon/icons/azure/azure-original.svg';
import mysqlLogo from 'devicon/icons/mysql/mysql-original.svg';
import { portfolioData } from '../data/portfolioData';

const DEVICON_MAP = {
  java: { src: javaLogo, className: 'is-java' },
  c: { src: cLogo, className: 'is-c' },
  git: { src: gitLogo, className: 'is-git' },
  github: { src: githubLogo, className: 'is-dark-logo' },
  'microsoft azure': { src: azureLogo, className: 'is-azure' },
  mysql: { src: mysqlLogo, className: 'is-mysql' },
};

function ConnectedBlocksIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="skill-tile-logo skill-tile-oop-svg"
      width="36"
      height="36"
      aria-hidden="true"
      focusable="false"
    >
      {/* Connector lines */}
      <path
        d="M32 22V32M32 32H18V40M32 32H46V40"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
      {/* Top parent block */}
      <rect
        x="21"
        y="6"
        width="22"
        height="16"
        rx="3"
        fill="rgba(168, 220, 235, 0.16)"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      {/* Bottom left block */}
      <rect
        x="7"
        y="40"
        width="22"
        height="18"
        rx="3"
        fill="rgba(168, 220, 235, 0.1)"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      {/* Bottom right block */}
      <rect
        x="35"
        y="40"
        width="22"
        height="18"
        rx="3"
        fill="rgba(168, 220, 235, 0.1)"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      {/* Inner detail ticks */}
      <line x1="27" y1="14" x2="37" y2="14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="13" y1="49" x2="23" y2="49" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="41" y1="49" x2="51" y2="49" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function SkillLogo({ name }) {
  const key = name.toLowerCase();
  if (key === 'oop') {
    return <ConnectedBlocksIcon />;
  }
  const entry = DEVICON_MAP[key];
  if (!entry) return null;

  return (
    <img
      src={entry.src}
      alt=""
      width="36"
      height="36"
      className={`skill-tile-logo ${entry.className}`}
      aria-hidden="true"
    />
  );
}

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
          <p className="skills-flip-hint">Click or tap any skill tile to see where it is used in my project repos.</p>
        </div>

        <div className="skills-groups-stack">
          {groups.map((group, idx) => (
            <div key={group.title} className="skill-group-plate">
              <div className="skill-group-header">
                <span className="skill-group-index">0{idx + 1}</span>
                <h3>{group.title}</h3>
              </div>

              <div className="skills-tile-grid">
                {group.items.map((skillName) => {
                  const isFlipped = Boolean(flipped[skillName]);
                  const detail = usage[skillName] || 'Listed in my portfolio skills.';

                  return (
                    <button
                      key={skillName}
                      type="button"
                      className={`power-card skill-tile ${isFlipped ? 'is-flipped' : ''}`}
                      onClick={() => toggleCard(skillName)}
                      aria-pressed={isFlipped}
                    >
                      <span className="power-card-inner skill-tile-inner">
                        <span className="power-card-face power-card-front skill-tile-front">
                          <span className="skill-tile-logo-wrap">
                            <SkillLogo name={skillName} />
                          </span>
                          <span className="skill-tile-name">{skillName}</span>
                        </span>

                        <span className="power-card-face power-card-back skill-tile-back">
                          <span className="power-card-back-title">{skillName}</span>
                          <span className="power-card-back-text">{detail}</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-statement-card">
          <p>{portfolioData.skills.statement}</p>
        </div>
      </div>
    </section>
  );
}
