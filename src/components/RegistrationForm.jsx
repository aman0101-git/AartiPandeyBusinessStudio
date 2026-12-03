import React, { useRef, useState } from 'react';
import { SERVICES } from '../data/services.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  service: '',
};

function validateField(name, value) {
  const trimmed = value.trim();

  if (name === 'fullName') {
    if (!trimmed) {
      return 'Full name is required.';
    }
    if (trimmed.length < 2) {
      return 'Full name must be at least 2 characters.';
    }
    return '';
  }

  if (name === 'email') {
    if (!trimmed) {
      return 'Email address is required.';
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Enter a valid email address (for example, name@example.com).';
    }
    return '';
  }

  if (name === 'service') {
    if (!trimmed) {
      return 'Please select a service of interest.';
    }
    return '';
  }

  return '';
}

function validateAll(values) {
  return {
    fullName: validateField('fullName', values.fullName),
    email: validateField('email', values.email),
    service: validateField('service', values.service),
  };
}

export default function RegistrationForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const serviceRef = useRef(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (isSubmitted) {
      setIsSubmitted(false);
    }

    if (touched[name] || errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validateAll(values);
    setTouched({ fullName: true, email: true, service: true });
    setErrors(nextErrors);

    if (nextErrors.fullName) {
      setIsSubmitted(false);
      fullNameRef.current?.focus();
      return;
    }

    if (nextErrors.email) {
      setIsSubmitted(false);
      emailRef.current?.focus();
      return;
    }

    if (nextErrors.service) {
      setIsSubmitted(false);
      serviceRef.current?.focus();
      return;
    }

    setIsSubmitted(true);
    setValues(INITIAL_VALUES);
    setTouched({});
    setErrors({});
  };

  return (
    <section
      id="registration"
      className="registration-section container"
      aria-labelledby="registration-heading"
    >
      <article className="registration-card">
        <h2 id="registration-heading" className="section-heading">
          Register your interest
        </h2>
        <p className="registration-intro">Tell us what you need help with.</p>

        <form className="registration-form" onSubmit={handleSubmit} noValidate>
          <fieldset className="form-fields">
            <legend className="visually-hidden">Registration details</legend>

            <p className="form-field">
              <label htmlFor="full-name" className="field-label">
                Full name
              </label>
              <input
                ref={fullNameRef}
                id="full-name"
                name="fullName"
                type="text"
                className={`field-control${errors.fullName ? ' field-control--invalid' : ''}`}
                placeholder="Enter your name"
                autoComplete="name"
                value={values.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'full-name-error' : undefined}
              />
              {errors.fullName && (
                <span id="full-name-error" className="field-error" role="alert">
                  {errors.fullName}
                </span>
              )}
            </p>

            <p className="form-field">
              <label htmlFor="email-address" className="field-label">
                Email address
              </label>
              <input
                ref={emailRef}
                id="email-address"
                name="email"
                type="email"
                className={`field-control${errors.email ? ' field-control--invalid' : ''}`}
                placeholder="name@example.com"
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-address-error' : undefined}
              />
              {errors.email && (
                <span id="email-address-error" className="field-error" role="alert">
                  {errors.email}
                </span>
              )}
            </p>

            <p className="form-field form-field--select">
              <label htmlFor="service-interest" className="field-label">
                Service of interest
              </label>
              <select
                ref={serviceRef}
                id="service-interest"
                name="service"
                className={`field-control field-select${errors.service ? ' field-control--invalid' : ''}`}
                value={values.service}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? 'service-interest-error' : undefined}
              >
                <option value="">Select a service</option>
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>
              {errors.service && (
                <span id="service-interest-error" className="field-error" role="alert">
                  {errors.service}
                </span>
              )}
            </p>
          </fieldset>

          <p className="form-actions">
            <button type="submit" className="btn btn-primary submit-btn">
              Submit registration
            </button>
          </p>

          <p className="form-note">Local confirmation only. No data is sent.</p>

          {isSubmitted && (
            <output className="form-status" role="status" aria-live="polite">
              Thank you. Your registration details have been checked. No data is sent.
            </output>
          )}
        </form>
      </article>
    </section>
  );
}
