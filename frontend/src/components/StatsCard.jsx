import React from 'react';
import { motion } from 'framer-motion';
import './StatsCard.css';

export default function StatsCard({ icon, label, value, color = '#2A7FFF', loading }) {
  return (
    <motion.div
      className="stats-card card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="stats-card-icon" style={{ background: color }}>
        {icon}
      </div>
      <div className="stats-card-info">
        <div className="stats-card-label">{label}</div>
        <div className="stats-card-value">
          {loading ? <span className="stats-card-skeleton" /> : value}
        </div>
      </div>
    </motion.div>
  );
}
