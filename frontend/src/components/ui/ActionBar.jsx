import React from "react";

export function ActionBar({ children, className = "", ...props }) {
  return (
    <div className={`actionBar ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}
