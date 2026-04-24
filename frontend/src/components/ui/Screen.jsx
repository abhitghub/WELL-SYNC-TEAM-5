import React from "react";

export function Screen({ children, className = "", ...props }) {
  return (
    <main className={`screen ${className}`} {...props}>
      <div className="container">{children}</div>
    </main>
  );
}
