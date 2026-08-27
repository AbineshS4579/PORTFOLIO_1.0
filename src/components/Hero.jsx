import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaTerminal, FaArrowRight, FaDownload } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { portfolioData } from '../data/portfolioData';

// Typing Animation Hook
const useTypewriter = (words, speed = 80, delay = 2500) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const word = words[currentWordIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(word.substring(0, currentText.length - 1));
      }, speed / 2);
    } else {
      timer = setTimeout(() => {
        setCurrentText(word.substring(0, currentText.length + 1));
      }, speed);
    }

    if (!isDeleting && currentText === word) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, speed, delay]);

  return currentText;
};

export default function Hero() {
  const words = ["Full-Stack Web Development", "Cloud Technologies", "Database Management"];
  const typingText = useTypewriter(words, 80, 2000);
  const [imgError, setImgError] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-glow"></div>
      <div className="floating-symbols">
        <span className="symbol s1">{"{"}</span>
        <span className="symbol s2">{"}"}</span>
        <span className="symbol s3">{"</>"}</span>
        <span className="symbol s4">{"const"}</span>
        <span className="symbol s5">{"import"}</span>
        <span className="symbol s6">{"=>"}</span>
      </div>

      <div className="hero-container">
        {/* Profile Photo Placeholder - Stays on top on mobile, on the right on desktop */}
        <motion.div 
          className="profile-photo-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="profile-photo-container">
            {!imgError ? (
              <img 
                src="/src/assets/profile.jpg" 
                alt="Abinesh S" 
                className="profile-photo"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="profile-photo-placeholder">
                <span>[ PROFILE PHOTO ]</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Hero Content */}
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="hero-sub" variants={itemVariants}>
            Hi, I'm
          </motion.p>
          <motion.h1 className="hero-name" variants={itemVariants}>
            Abinesh S
          </motion.h1>
          <motion.h2 className="hero-degree" variants={itemVariants}>
            B.Tech – Artificial Intelligence and Data Science
          </motion.h2>
          <motion.div className="hero-typing-container" variants={itemVariants}>
            <span className="hero-typing-prefix">Interested in </span>
            <span className="hero-typing">{typingText}</span>
            <span className="cursor-blink">|</span>
          </motion.div>
          <motion.p className="hero-description" variants={itemVariants}>
            {portfolioData.personalInfo.bio}
          </motion.p>

          {/* Primary Action Buttons */}
          <motion.div className="hero-cta" variants={itemVariants}>
            <a href="#projects" className="btn-primary">
              <span>View Projects</span>
              <FaArrowRight size={14} />
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>
          </motion.div>

          {/* Resume Action Buttons */}
          <motion.div className="hero-resume-group" variants={itemVariants}>
            <a 
              href={portfolioData.personalInfo.resumeUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-resume-action"
            >
              <span>View Resume</span>
              <FaArrowRight size={12} style={{ transform: "rotate(-45deg)" }} />
            </a>
            <a 
              href={portfolioData.personalInfo.resumeUrl} 
              download="Abinesh_S_Resume.pdf" 
              className="btn-resume-action download"
            >
              <FaDownload size={12} />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div className="hero-socials" variants={itemVariants}>
            <a href={portfolioData.personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin size={22} />
            </a>
            <a href={portfolioData.personalInfo.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub size={22} />
            </a>
            <a href={portfolioData.personalInfo.socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
              <SiLeetcode size={22} />
            </a>
            <a href={portfolioData.personalInfo.socials.kattis} target="_blank" rel="noopener noreferrer" aria-label="Kattis">
              <FaTerminal size={22} title="Kattis Profile" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
