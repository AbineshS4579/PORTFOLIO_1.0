import React from 'react';
import { FaLinkedin, FaGithub, FaTerminal } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { FaXTwitter } from 'react-icons/fa6';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h2 className="footer-logo">ABINESH S</h2>
        <p className="footer-tagline">
          B.Tech AI &amp; Data Science
        </p>

        <div className="footer-socials">
          <a href={portfolioData.personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin size={20} />
          </a>
          <a href={portfolioData.personalInfo.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub size={20} />
          </a>
          <a href={portfolioData.personalInfo.socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
            <SiLeetcode size={20} />
          </a>
          <a href={portfolioData.personalInfo.socials.kattis} target="_blank" rel="noopener noreferrer" aria-label="Kattis">
            <FaTerminal size={20} title="Kattis Profile" />
          </a>
          <a href={portfolioData.personalInfo.socials.x} target="_blank" rel="noopener noreferrer" aria-label="X">
            <FaXTwitter size={19} title="X Profile" />
          </a>
        </div>

        <div className="footer-copyright">
          <p>&copy;</p>
        </div>
      </div>
    </footer>
  );
}
