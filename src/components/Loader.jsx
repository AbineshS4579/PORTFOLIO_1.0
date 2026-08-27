import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Loader({ setLoading }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, [setLoading]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'var(--bg-primary)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 99999,
      }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{ textAlign: 'center' }}
      >
        <h1 style={{ 
          fontSize: '2.5rem', 
          fontWeight: 800, 
          letterSpacing: '4px',
          color: 'var(--text-primary)',
          marginBottom: '10px'
        }}>
          ABINESH S
        </h1>
        <p style={{ color: 'var(--accent)', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '2px' }}>
          PORTFOLIO
        </p>
      </motion.div>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: '120px' }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        style={{
          height: '3px',
          backgroundColor: 'var(--accent)',
          borderRadius: '2px',
          marginTop: '20px',
        }}
      />
    </motion.div>
  );
}
