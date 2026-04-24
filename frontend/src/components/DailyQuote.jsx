import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const quotes = [
  "Your health is your greatest wealth.",
  "Small daily improvements lead to long-term success.",
  "Take care of your body. It's the only place you have to live.",
  "Prevention is better than cure.",
  "Healthy habits build a healthier life."
];

export default function DailyQuote() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);
  }, []);

  if (!quote) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.1), rgba(14, 165, 233, 0.1))',
        padding: '24px 32px',
        borderRadius: '20px',
        border: '1px solid rgba(20, 184, 166, 0.2)',
        marginTop: '32px',
        boxShadow: 'var(--shadow-sm)',
        backdropFilter: 'blur(10px)'
      }}
    >
      <h3 style={{ margin: '0 0 12px 0', fontSize: '18px', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '22px' }}>🌿</span> Daily Health Quote
      </h3>
      <p style={{ 
        margin: 0, 
        fontStyle: 'italic', 
        fontSize: '16px', 
        color: 'var(--text-muted)',
        lineHeight: 1.6 
      }}>
        "{quote}"
      </p>
    </motion.div>
  );
}
