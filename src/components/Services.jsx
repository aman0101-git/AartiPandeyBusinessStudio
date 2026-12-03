import React from 'react';
import { SERVICES } from '../data/services.js';

export default function Services() {
  return (
    <section id="services" className="services-section container" aria-labelledby="services-heading">
      <h2 id="services-heading" className="section-heading">
        How we can help
      </h2>

      <ul className="services-grid">
        {SERVICES.map((service) => (
          <li key={service.id} className="service-item">
            <article className="service-card">
              <span className="service-index" aria-hidden="true">
                {service.id}
              </span>
              <h3 className="service-title">{service.name}</h3>
              <p className="service-description">{service.description}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
