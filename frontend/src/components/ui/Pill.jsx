import React from "react";

export function Pill({ active = false, children, onClick, className = "", ...props }) {
  return (
    <button
      type="button"
      className={`pill ${active ? "active" : ""} ${className}`.trim()}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
