import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Loader({ setLoading }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => {
      setLoading(false);
    }, prefersReduced ? 100 : 800);
    return () => clearTimeout(timer);
  }, [setLoading]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="loader-screen"
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="loader-inner"
      >
        <p className="loader-eyebrow">BUILDING IN THE CLOUD</p>
        <h1 className="loader-title">ABINESH S</h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '132px' }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="loader-bar"
        />
      </motion.div>
    </motion.div>
  );
}
