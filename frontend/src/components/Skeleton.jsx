import React from 'react';
import './Skeleton.css';

export default function Skeleton({ width = '100%', height = 24, style = {}, className = '' }) {
  return (
    <span
      className={`skeleton ${className}`}
      style={{ width, height, ...style }}
      aria-label="Loading placeholder"
    />
  );
}
