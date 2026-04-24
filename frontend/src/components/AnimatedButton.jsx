import React from 'react';
import { motion } from 'framer-motion';
import './AnimatedButton.css';

export default function AnimatedButton({ children, className = '', ...props }) {
  return (
    <motion.button
      className={`animated-btn ${className}`}
      whileHover={{ scale: 1.06, boxShadow: '0 0 16px #2A7FFF55' }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
