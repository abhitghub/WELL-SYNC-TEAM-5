import React from "react";

export function Button({ variant = "primary", children, className = "", fullWidth = false, ...props }) {
  const baseClass = variant === "ghost" ? "btn-ghost" : "btn-primary";
  return (
    <button
      className={`btn ${baseClass} ${fullWidth ? "btn-full" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
