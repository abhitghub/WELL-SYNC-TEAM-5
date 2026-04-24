import React from "react";
import { Button } from "./Button";

export function HeroCard({ label, title, subtitle, image, cta, onAction, className = "" }) {
  return (
    <article className={`hero-card ${className}`.trim()}>
      {image ? (
        <div className="hero-card-media" style={{ backgroundImage: `url(${image})` }} />
      ) : (
        <div className="hero-card-media" style={{ background: "linear-gradient(135deg, #dbeafe, #f0f9ff)" }} />
      )}
      <div className="hero-card-body">
        {label && <span className="pill pill-soft">{label}</span>}
        <h3>{title}</h3>
        <p className="text-muted">{subtitle}</p>
        {cta && (
          <Button variant="primary" className="btn-small" onClick={onAction}>
            {cta}
          </Button>
        )}
      </div>
    </article>
  );
}
