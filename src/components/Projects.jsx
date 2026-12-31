import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaBookOpen,
  FaChevronLeft,
  FaChevronRight,
  FaExternalLinkAlt,
  FaGithub,
  FaTimes,
} from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const stopFlip = (e) => {
  e.stopPropagation();
};

const ImagePage = React.forwardRef(function ImagePage(
  { project, spreadIndex, totalSpreads, pageNumber },
  ref
) {
  return (
    <div ref={ref} className="book-page book-page-left">
      <div className="book-page-inner book-image-page">
        <div className="book-page-meta">
          <span className="book-plate-label">
            Project {String(spreadIndex + 1).padStart(2, '0')} / {String(totalSpreads).padStart(2, '0')}
          </span>
          <span className="book-page-type">{project.type}</span>
        </div>

        <div className="book-image-frame">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="book-project-img"
            loading="lazy"
            width="1600"
            height="1000"
          />
          <div className="book-image-vignette" aria-hidden="true" />
        </div>

        <div className="book-image-caption">
          <span className="caption-dot" aria-hidden="true" />
          <span>{project.imageNote}</span>
        </div>

        <span className="book-page-num left">{pageNumber}</span>
      </div>
    </div>
  );
});

const DetailsPage = React.forwardRef(function DetailsPage(
  { project, pageNumber },
  ref
) {
  return (
    <div ref={ref} className="book-page book-page-right">
      <div className="book-page-inner book-details-page">
        <div className="book-details-header">
          {project.subtitle && (
            <span className="book-subtitle">{project.subtitle}</span>
          )}
          <h3 className="book-project-title">{project.title}</h3>
        </div>

        <p className="book-project-desc">{project.description}</p>

        {project.features && project.features.length > 0 && (
          <div className="book-section-block">
            <h4 className="book-block-label">Key Features</h4>
            <ul className="book-features-list">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <div className="book-section-block">
            <h4 className="book-block-label">Technologies</h4>
            <div className="book-tech-list">
              {project.technologies.map((tech) => (
                <span key={tech} className="book-tech-badge">{tech}</span>
              ))}
            </div>
          </div>
        )}

        <div
          className="book-actions"
          onMouseDown={stopFlip}
          onTouchStart={stopFlip}
          onClick={stopFlip}
        >
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary book-action-btn"
          >
            <FaGithub size={15} />
            <span>View Repo</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary book-action-btn"
            >
              <span>Live Link</span>
              <FaExternalLinkAlt size={12} />
            </a>
          )}
        </div>

        <span className="book-page-num right">{pageNumber}</span>
      </div>
    </div>
  );
});

function StaticSpread({ project, spreadIndex, totalSpreads, isMobile }) {
  return (
    <div className={`book-static-spread ${isMobile ? 'is-mobile' : ''}`}>
      <div className="book-static-pane book-static-image">
        <div className="book-page-meta">
          <span className="book-plate-label">
            Project {String(spreadIndex + 1).padStart(2, '0')} / {String(totalSpreads).padStart(2, '0')}
          </span>
          <span className="book-page-type">{project.type}</span>
        </div>

        <div className="book-image-frame">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="book-project-img"
            width="1600"
            height="1000"
          />
          <div className="book-image-vignette" aria-hidden="true" />
        </div>

        <div className="book-image-caption">
          <span className="caption-dot" aria-hidden="true" />
          <span>{project.imageNote}</span>
        </div>
      </div>

      <div className="book-static-pane book-static-details">
        <div className="book-details-header">
          {project.subtitle && (
            <span className="book-subtitle">{project.subtitle}</span>
          )}
          <h3 className="book-project-title">{project.title}</h3>
        </div>

        <p className="book-project-desc">{project.description}</p>

        {project.features && project.features.length > 0 && (
          <div className="book-section-block">
            <h4 className="book-block-label">Key Features</h4>
            <ul className="book-features-list">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <div className="book-section-block">
            <h4 className="book-block-label">Technologies</h4>
            <div className="book-tech-list">
              {project.technologies.map((tech) => (
                <span key={tech} className="book-tech-badge">{tech}</span>
              ))}
            </div>
          </div>
        )}

        <div className="book-actions">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary book-action-btn"
          >
            <FaGithub size={15} />
            <span>View Repo</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary book-action-btn"
            >
              <span>Live Link</span>
              <FaExternalLinkAlt size={12} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const projects = portfolioData.projects;
  const totalSpreads = projects.length;
  const totalPages = totalSpreads * 2;

  const [isOpen, setIsOpen] = useState(false);
  const [currentSpread, setCurrentSpread] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const bookRef = useRef(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 900px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setIsMobile(mobileQuery.matches);
      setReducedMotion(motionQuery.matches);
    };

    sync();
    mobileQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);
    return () => {
      mobileQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, []);

  const useFlipBook = isOpen && !isMobile && !reducedMotion;

  const pages = useMemo(() => {
    const list = [];
    projects.forEach((project, idx) => {
      list.push(
        <ImagePage
          key={`${project.id}-img`}
          project={project}
          spreadIndex={idx}
          totalSpreads={totalSpreads}
          pageNumber={idx * 2 + 1}
        />
      );
      list.push(
        <DetailsPage
          key={`${project.id}-info`}
          project={project}
          pageNumber={idx * 2 + 2}
        />
      );
    });
    return list;
  }, [projects, totalSpreads]);

  const handleOpen = () => {
    setCurrentSpread(0);
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setCurrentSpread(0);
  };

  const handlePrev = useCallback(() => {
    if (useFlipBook) {
      bookRef.current?.pageFlip()?.flipPrev();
      return;
    }
    setCurrentSpread((prev) => Math.max(0, prev - 1));
  }, [useFlipBook]);

  const handleNext = useCallback(() => {
    if (useFlipBook) {
      bookRef.current?.pageFlip()?.flipNext();
      return;
    }
    setCurrentSpread((prev) => Math.min(totalSpreads - 1, prev + 1));
  }, [useFlipBook, totalSpreads]);

  const handleFlipEvent = useCallback((e) => {
    const pageIndex = typeof e?.data === 'number' ? e.data : 0;
    setCurrentSpread(Math.floor(pageIndex / 2));
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleNext, handlePrev]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (delta < -48) handleNext();
    else if (delta > 48) handlePrev();
  };

  const leftPage = currentSpread * 2 + 1;
  const rightPage = Math.min(totalPages, leftPage + 1);
  const canGoPrev = currentSpread > 0;
  const canGoNext = currentSpread < totalSpreads - 1;

  return (
    <section id="projects" className="band band-shadow projects-book-section">
      <div className="section-inner">
        <div className="rail-header book-section-header">
          <div className="stacked-heading">
            <span className="heading-small">Selected</span>
            <h2 className="heading-big">
              PROJECTS.
              <span className="row-count">{totalSpreads}</span>
            </h2>
          </div>

          {isOpen && (
            <button
              type="button"
              className="book-close-btn"
              onClick={handleClose}
              aria-label="Close projects book"
            >
              <FaTimes size={13} />
              <span>Close Book</span>
            </button>
          )}
        </div>

        <div className="book-stage">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="closed-cover"
                className="book-cover-wrapper"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: reducedMotion ? 0.15 : 0.35 }}
              >
                <button
                  type="button"
                  className="book-cover"
                  onClick={handleOpen}
                  aria-label="Open My Projects book"
                >
                  <div className="book-cover-spine" aria-hidden="true" />
                  <div className="book-cover-edges" aria-hidden="true" />
                  <div className="book-cover-surface">
                    <span className="cover-corner tl" aria-hidden="true" />
                    <span className="cover-corner tr" aria-hidden="true" />
                    <span className="cover-corner bl" aria-hidden="true" />
                    <span className="cover-corner br" aria-hidden="true" />

                    <span className="cover-eyebrow">Volume 01 · Portfolio Edition</span>
                    <h3 className="cover-title">My Projects</h3>
                    <p className="cover-subtitle">
                      {totalSpreads} curated builds &amp; code archives
                    </p>

                    <div className="cover-rule" aria-hidden="true" />

                    <span className="cover-author">{portfolioData.personalInfo.name}</span>

                    <span className="cover-cta">
                      <FaBookOpen size={14} />
                      <span>Click to Open</span>
                    </span>
                  </div>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="open-book"
                className="book-open-wrapper"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0.15 : 0.35 }}
              >
                {useFlipBook ? (
                  <div className="flipbook-frame">
                    <div className="book-spine-shadow" aria-hidden="true" />
                    <HTMLFlipBook
                      ref={bookRef}
                      width={560}
                      height={600}
                      size="stretch"
                      minWidth={400}
                      maxWidth={640}
                      minHeight={540}
                      maxHeight={660}
                      drawShadow={true}
                      maxShadowOpacity={0.55}
                      flippingTime={720}
                      usePortrait={false}
                      startPage={0}
                      showCover={false}
                      mobileScrollSupport={true}
                      showPageCorners={true}
                      clickEventForward={true}
                      useMouseEvents={true}
                      onFlip={handleFlipEvent}
                      className="projects-flipbook"
                    >
                      {pages}
                    </HTMLFlipBook>
                  </div>
                ) : (
                  <div
                    className="book-static-frame"
                    onTouchStart={onTouchStart}
                    onTouchEnd={onTouchEnd}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={projects[currentSpread].id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0.18 : 0.25 }}
                      >
                        <StaticSpread
                          project={projects[currentSpread]}
                          spreadIndex={currentSpread}
                          totalSpreads={totalSpreads}
                          isMobile={isMobile}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                )}

                {/* Navigation Controls & Page Indicator */}
                <div className="book-controls">
                  <button
                    type="button"
                    className="book-nav-btn"
                    onClick={handlePrev}
                    disabled={!canGoPrev}
                    aria-label="Previous project page"
                  >
                    <FaChevronLeft size={13} />
                    <span>Previous</span>
                  </button>

                  <div className="book-page-indicator" aria-live="polite">
                    <span className="indicator-main">
                      {isMobile
                        ? `Page ${currentSpread + 1} of ${totalSpreads}`
                        : `Pages ${leftPage}–${rightPage} of ${totalPages}`}
                    </span>
                    <span className="indicator-sub">
                      {projects[currentSpread].subtitle || projects[currentSpread].title}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="book-nav-btn"
                    onClick={handleNext}
                    disabled={!canGoNext}
                    aria-label="Next project page"
                  >
                    <span>Next</span>
                    <FaChevronRight size={13} />
                  </button>
                </div>

                <p className="book-hint">
                  {isMobile
                    ? 'Swipe sideways or use buttons to turn pages'
                    : reducedMotion
                      ? 'Use buttons or arrow keys to switch pages'
                      : 'Click page corners, drag to flip, or use arrow keys'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="book-footer-bar">
          <span>Want to explore all repositories?</span>
          <a
            href={portfolioData.personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="book-github-link"
          >
            <FaGithub size={15} />
            <span>Visit GitHub Profile</span>
          </a>
        </div>
      </div>
    </section>
  );
}
