import React from 'react';
import './Loader.css';

export default function Loader({ size = 48, color = '#2A7FFF' }) {
  return (
    <span
      className="loader"
      style={{ width: size, height: size, borderTopColor: color }}
      aria-label="Loading"
    />
  );
}
