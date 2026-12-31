import React, { useEffect, useRef, useState } from 'react';

const SPOKE_COUNT = 8;
const CENTER = 50;
const SPOKE_RADIUS = 46;
const RING_RADII = [15, 28, 41];

const degToRad = (deg) => (deg * Math.PI) / 180;

const buildSpokes = () =>
  Array.from({ length: SPOKE_COUNT }, (_, i) => {
    const angle = degToRad(i * (360 / SPOKE_COUNT));
    return {
      x2: (CENTER + Math.cos(angle) * SPOKE_RADIUS).toFixed(2),
      y2: (CENTER + Math.sin(angle) * SPOKE_RADIUS).toFixed(2),
    };
  });

const buildRingPath = (radius) => {
  const step = 360 / SPOKE_COUNT;
  const controlRadius = radius * 0.78;
  let d = '';

  for (let i = 0; i < SPOKE_COUNT; i++) {
    const startAngle = degToRad(i * step);
    const midAngle = degToRad(i * step + step / 2);
    const endAngle = degToRad((i + 1) * step);

    const sx = CENTER + Math.cos(startAngle) * radius;
    const sy = CENTER + Math.sin(startAngle) * radius;
    const cx = CENTER + Math.cos(midAngle) * controlRadius;
    const cy = CENTER + Math.sin(midAngle) * controlRadius;
    const ex = CENTER + Math.cos(endAngle) * radius;
    const ey = CENTER + Math.sin(endAngle) * radius;

    if (i === 0) {
      d += `M ${sx.toFixed(2)} ${sy.toFixed(2)}`;
    }
    d += ` Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${ex.toFixed(2)} ${ey.toFixed(2)}`;
  }
  return `${d} Z`;
};

const SPOKES = buildSpokes();
const RINGS = RING_RADII.map(buildRingPath);

function SpiderWebSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {SPOKES.map((spoke, i) => (
        <line
          key={`s-${i}`}
          x1={CENTER}
          y1={CENTER}
          x2={spoke.x2}
          y2={spoke.y2}
        />
      ))}
      {RINGS.map((d, i) => (
        <path key={`r-${i}`} d={d} />
      ))}
    </svg>
  );
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], .interactive, .power-card, .profile-card';

const NON_EMPTY_SPACE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], .interactive, .power-card, .profile-card, .book-cover, .book-page, .book-static-spread, .glass-card, .skill-group-plate, .terminal-shell, nav, form';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);
  const [cursorEnabled, setCursorEnabled] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [bursts, setBursts] = useState([]);
  const [webShots, setWebShots] = useState([]);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      const canAnimate = !motionQuery.matches;
      const activeCursor = pointerQuery.matches && canAnimate;
      setMotionAllowed(canAnimate);
      setCursorEnabled(activeCursor);
      document.body.classList.toggle('has-web-cursor', activeCursor);
    };

    sync();
    pointerQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);

    return () => {
      document.body.classList.remove('has-web-cursor');
      pointerQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, []);

  // Web-shot: fires a short fading web line when clicking empty space (works when motion is allowed)
  useEffect(() => {
    if (!motionAllowed) return;

    const handleEmptyClick = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (target.closest(NON_EMPTY_SPACE_SELECTOR)) return;

      const x = e.clientX;
      const y = e.clientY;
      // Shoot diagonally toward the nearest upper corner direction for a short crisp line
      const angle = x > window.innerWidth / 2 ? -142 : -38;
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      setWebShots((prev) => [...prev.slice(-3), { id, x, y, angle }]);
      window.setTimeout(() => {
        setWebShots((prev) => prev.filter((item) => item.id !== id));
      }, 520);
    };

    window.addEventListener('pointerdown', handleEmptyClick, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleEmptyClick);
    };
  }, [motionAllowed]);

  useEffect(() => {
    if (!cursorEnabled) return;

    let rafId;
    const animate = () => {
      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;
      currentPos.current.x += dx * 0.22;
      currentPos.current.y += dy * 0.22;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const handleMouseMove = (e) => {
      if (!visibleRef.current) {
        currentPos.current.x = e.clientX;
        currentPos.current.y = e.clientY;
        visibleRef.current = true;
        setIsVisible(true);
      }
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };
    const handleMouseEnter = () => {
      visibleRef.current = true;
      setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) {
        setIsHovered(false);
        return;
      }
      setIsHovered(Boolean(target.closest(INTERACTIVE_SELECTOR)));
    };

    const handleClick = (e) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const burst = { id, x: e.clientX, y: e.clientY };
      setBursts((prev) => [...prev.slice(-3), burst]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 460);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    window.addEventListener('mousedown', handleClick, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleClick);
    };
  }, [cursorEnabled]);

  return (
    <>
      {cursorEnabled && (
        <>
          <div
            ref={cursorRef}
            className={`web-cursor ${isHovered ? 'hovered' : ''} ${isVisible ? 'visible' : ''}`}
            aria-hidden="true"
          >
            <SpiderWebSvg className="web-cursor-svg" />
          </div>

          {bursts.map((burst) => (
            <div
              key={burst.id}
              className="web-burst"
              style={{ left: `${burst.x}px`, top: `${burst.y}px` }}
              aria-hidden="true"
            >
              <SpiderWebSvg className="web-burst-svg" />
            </div>
          ))}
        </>
      )}

      {motionAllowed &&
        webShots.map((shot) => (
          <div
            key={shot.id}
            className="web-shot"
            style={{
              left: `${shot.x}px`,
              top: `${shot.y}px`,
              transform: `rotate(${shot.angle}deg)`,
            }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 150 24" className="web-shot-svg" focusable="false">
              <line x1="0" y1="12" x2="146" y2="12" className="web-shot-main" />
              <line x1="24" y1="12" x2="36" y2="5" className="web-shot-tick" />
              <line x1="56" y1="12" x2="70" y2="19" className="web-shot-tick" />
              <line x1="92" y1="12" x2="108" y2="5" className="web-shot-tick" />
              <line x1="122" y1="12" x2="136" y2="19" className="web-shot-tick" />
              <circle cx="146" cy="12" r="2.2" className="web-shot-tip" />
            </svg>
          </div>
        ))}
    </>
  );
}
