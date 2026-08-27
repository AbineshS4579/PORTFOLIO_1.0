import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub, FaChartLine, FaUtensils, FaUserAlt } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const getProjectVisual = (id) => {
  switch (id) {
    case 'finsakthi':
      return (
        <div className="project-visual finsakthi-visual">
          <FaChartLine size={44} className="visual-icon" />
          <div className="visual-overlay-graph">
            <span className="bar b1"></span>
            <span className="bar b2"></span>
            <span className="bar b3"></span>
          </div>
        </div>
      );
    case 'swiggy-mock':
      return (
        <div className="project-visual swiggy-visual">
          <FaUtensils size={44} className="visual-icon" />
          <div className="visual-overlay-circles">
            <span className="circle c1"></span>
            <span className="circle c2"></span>
          </div>
        </div>
      );
    case 'portfolio-html':
      return (
        <div className="project-visual portfolio-visual">
          <FaUserAlt size={44} className="visual-icon" />
          <div className="visual-overlay-code">
            <code>&lt;portfolio /&gt;</code>
          </div>
        </div>
      );
    default:
      return <div className="project-visual default-visual">Code</div>;
  }
};

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>

      <motion.div 
        className="grid-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {portfolioData.projects.map((project) => (
          <motion.div 
            key={project.id} 
            variants={cardVariants}
            className="glass-card project-card"
          >
            {getProjectVisual(project.id)}
            
            <div className="project-card-body">
              <span className="project-type">{project.type}</span>
              <h3>{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              
              {project.technologies && project.technologies.length > 0 && (
                <div className="project-tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">{tech}</span>
                  ))}
                </div>
              )}

              <div className="project-links">
                {project.liveUrl ? (
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-primary project-btn"
                  >
                    <span>View Project</span>
                    <FaExternalLinkAlt size={12} />
                  </a>
                ) : (
                  <span className="btn-secondary project-btn disabled-btn">
                    Local Environment Only
                  </span>
                )}
                {project.githubUrl && (
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-secondary project-btn icon-only"
                    aria-label="GitHub Repository"
                  >
                    <FaGithub size={16} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div 
        className="more-projects-section glass-card"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <div className="more-projects-content">
          <h3>More Projects</h3>
          <p>Explore more of my projects and coding work on GitHub.</p>
        </div>
        <a 
          href={portfolioData.personalInfo.socials.github} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-primary"
        >
          <span>Visit GitHub</span>
          <FaGithub size={16} />
        </a>
      </motion.div>
    </section>
  );
}
