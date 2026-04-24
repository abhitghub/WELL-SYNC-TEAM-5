import React from "react";

export const Input = React.forwardRef(({ label, className = "", ...props }, ref) => {
  return (
    <label className={`field ${className}`.trim()}>
      {label && <span className="label">{label}</span>}
      <input ref={ref} className="input" {...props} />
    </label>
  );
});

Input.displayName = "Input";
