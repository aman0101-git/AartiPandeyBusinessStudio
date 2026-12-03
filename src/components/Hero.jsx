import React from 'react';

export default function Hero() {
  return (
    <section className="hero-section container" aria-labelledby="hero-heading">
      <header className="hero-copy">
        <p className="hero-eyebrow">BUSINESS SUPPORT / INDIA</p>
        <h1 id="hero-heading" className="hero-title">
          Make your next business move with confidence.
        </h1>
        <p className="hero-description">
          Practical guidance for small teams, from planning to daily operations.
        </p>
        <a href="#registration" className="btn btn-primary hero-cta">
          Register your interest
        </a>
      </header>

      <figure className="hero-media">
        <img
          src="/assets/planning.svg"
          alt="Business planning dashboard and checklist illustration"
          width="520"
          height="340"
          decoding="async"
          className="hero-illustration"
        />
      </figure>
    </section>
  );
}
