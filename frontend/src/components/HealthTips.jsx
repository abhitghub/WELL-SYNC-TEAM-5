import React from 'react';
import { motion } from 'framer-motion';

const tips = [
  { icon: "💧", title: "Stay Hydrated", desc: "Drink at least 8 glasses of water daily." },
  { icon: "🏃", title: "Move Regularly", desc: "30 minutes of walking improves heart health." },
  { icon: "😴", title: "Sleep Well", desc: "7–8 hours of sleep improves immunity." },
  { icon: "🥗", title: "Balanced Diet", desc: "Include vegetables and fruits in meals." }
];

export default function HealthTips() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      style={{ marginTop: '32px' }}
    >
      <div className="section-head" style={{ marginBottom: '20px' }}>
        <h2 style={{ margin: 0, fontSize: '20px', display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: '24px', marginRight: '8px' }}>💡</span> Today's Health Tips
        </h2>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px'
      }}>
        {tips.map((tip, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -5 }}
            style={{
              background: 'var(--surface)',
              padding: '20px',
              borderRadius: '20px',
              border: '1px solid rgba(15, 23, 42, 0.05)',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              gap: '16px',
              alignItems: 'flex-start',
              transition: 'background 0.3s'
            }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(16, 185, 129, 0.1))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              flexShrink: 0
            }}>
              {tip.icon}
            </div>
            <div>
              <h4 style={{ margin: '0 0 6px 0', fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>
                {tip.title}
              </h4>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {tip.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
