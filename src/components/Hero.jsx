import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaLinkedin,
  FaGithub,
  FaTerminal,
  FaArrowRight,
  FaDownload,
  FaFileAlt,
  FaRocket,
  FaCheck,
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { portfolioData } from '../data/portfolioData';
import profileImg from '../assets/profile.png';

const PIPELINE_STAGES = ['Code', 'Build', 'Test', 'Deploy'];

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const [pipelineStage, setPipelineStage] = useState(-1); // -1 idle, 0..3 running, 4 done
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleLaunchPipeline = () => {
    if (pipelineStage >= 0 && pipelineStage < PIPELINE_STAGES.length) return;

    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollToProjects = () => {
      const target = document.getElementById('projects');
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    };

    if (reducedMotion) {
      setPipelineStage(PIPELINE_STAGES.length);
      scrollToProjects();
      const resetId = window.setTimeout(() => setPipelineStage(-1), 2200);
      timersRef.current.push(resetId);
      return;
    }

    setPipelineStage(0);
    PIPELINE_STAGES.forEach((_, idx) => {
      if (idx === 0) return;
      const tid = window.setTimeout(() => {
        setPipelineStage(idx);
      }, idx * 420);
      timersRef.current.push(tid);
    });

    const finishId = window.setTimeout(() => {
      setPipelineStage(PIPELINE_STAGES.length);
      scrollToProjects();
    }, PIPELINE_STAGES.length * 420);

    const resetId = window.setTimeout(() => {
      setPipelineStage(-1);
    }, PIPELINE_STAGES.length * 420 + 2600);

    timersRef.current.push(finishId, resetId);
  };

  const isRunning = pipelineStage >= 0 && pipelineStage < PIPELINE_STAGES.length;
  const isDone = pipelineStage === PIPELINE_STAGES.length;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { y: 16, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section id="home" className="hero-section">
      {/* Giant faded Anton background word running off screen edges */}
      <div className="hero-bg-word" aria-hidden="true">RISE</div>
      <div className="hero-red-glow" aria-hidden="true" />
      <div className="hero-bottom-fade" aria-hidden="true" />

      <div className="hero-container">
        {/* Editorial Poster Composition */}
        <motion.div
          className="hero-poster"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-id-strip" variants={itemVariants}>
            <span className="hero-id-name">{portfolioData.personalInfo.name}</span>
            <span className="hero-id-sep" aria-hidden="true">/</span>
            <span className="hero-id-role">{portfolioData.personalInfo.title}</span>
          </motion.div>

          <motion.div className="hero-editorial-stack" variants={itemVariants}>
            <p className="hero-top-line">Every great build has an</p>
            <h1 className="hero-mega-word">ORIGIN.</h1>
            <p className="hero-bottom-line">This one is mine.</p>
          </motion.div>

          <motion.div className="hero-lower-grid" variants={itemVariants}>
            <div className="hero-actions-column">
              <div className="hero-cta">
                <a href="#projects" className="btn-primary">
                  <span>View Projects</span>
                  <FaArrowRight size={14} />
                </a>
                <button
                  type="button"
                  className="btn-pipeline"
                  onClick={handleLaunchPipeline}
                  disabled={isRunning}
                >
                  <FaRocket size={13} aria-hidden="true" />
                  <span>{isRunning ? 'Running...' : 'Launch my pipeline'}</span>
                  <span className="demo-tag">Demo</span>
                </button>
                <a
                  href={portfolioData.personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <FaFileAlt size={14} />
                  <span>Resume</span>
                </a>
                <a
                  href={portfolioData.personalInfo.resumeUrl}
                  download="Abinesh_S_Resume.pdf"
                  className="btn-ghost-download"
                  aria-label="Download Resume"
                >
                  <FaDownload size={13} />
                  <span>Download</span>
                </a>
              </div>

              {(pipelineStage >= 0) && (
                <div className="pipeline-strip" role="status" aria-live="polite">
                  <div className="pipeline-steps">
                    {PIPELINE_STAGES.map((stage, idx) => {
                      const completed = isDone || pipelineStage > idx;
                      const active = !isDone && pipelineStage === idx;
                      return (
                        <React.Fragment key={stage}>
                          <span
                            className={`pipeline-step ${completed ? 'is-done' : ''} ${active ? 'is-active' : ''}`}
                          >
                            {completed && <FaCheck size={10} aria-hidden="true" />}
                            <span>{stage}</span>
                          </span>
                          {idx < PIPELINE_STAGES.length - 1 && (
                            <span
                              className={`pipeline-connector ${pipelineStage > idx ? 'is-done' : ''}`}
                              aria-hidden="true"
                            />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                  <span className="pipeline-note">
                    {isDone ? 'Demo complete — scrolling to Projects.' : `Demo stage: ${PIPELINE_STAGES[pipelineStage]}`}
                  </span>
                </div>
              )}

              <div className="hero-socials">
                <a href={portfolioData.personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedin size={19} />
                </a>
                <a href={portfolioData.personalInfo.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <FaGithub size={19} />
                </a>
                <a href={portfolioData.personalInfo.socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
                  <SiLeetcode size={19} />
                </a>
                <a href={portfolioData.personalInfo.socials.kattis} target="_blank" rel="noopener noreferrer" aria-label="Kattis">
                  <FaTerminal size={19} title="Kattis Profile" />
                </a>
              </div>
            </div>

            <div className="hero-portrait-card">
              <div className="profile-photo-container">
                {!imgError ? (
                  <img
                    src={profileImg}
                    alt={portfolioData.personalInfo.name}
                    className="profile-photo"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="profile-photo-placeholder">
                    <span>{portfolioData.personalInfo.name}</span>
                  </div>
                )}
              </div>
              <div className="profile-meta-strip">
                <span className="profile-meta-tag">B.Tech AI &amp; DS</span>
                <span className="profile-meta-year">{portfolioData.personalInfo.graduation}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
