import React, { useEffect, useRef, useState } from 'react';

const NAV_ITEMS = [
  { label: 'Services', href: '#services', isCta: false },
  { label: 'Registration', href: '#registration', isCta: false },
  { label: 'Get started', href: '#registration', isCta: true },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleButtonRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="site-header" id="top">
      <nav className="header-nav container" aria-label="Primary navigation">
        <a className="brand-link" href="#top" aria-label="Aarti Pandey Business Studio home">
          <img
            src="/assets/logo.svg"
            alt="Aarti Pandey Business Studio"
            width="220"
            height="41"
            className="brand-logo"
          />
        </a>

        <button
          ref={toggleButtonRef}
          type="button"
          className="menu-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation-list"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>

        <ul
          id="primary-navigation-list"
          className={`nav-list${isMenuOpen ? ' nav-list--open' : ''}`}
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className="nav-item">
              <a
                href={item.href}
                className={item.isCta ? 'btn btn-primary nav-cta' : 'nav-link'}
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
