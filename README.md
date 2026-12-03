# Aarti Pandey Business Studio — Landing Page

A single-page, mobile-first, responsive React landing page for Aarti Pandey Business Studio to facilitate local registration inquiries for small-business owners and operations teams in India.

## Live Preview & Repository

- **Live Deployment (Vercel):** https://aarti-pandey-business-studio.vercel.app/
- **GitHub Repository:** https://github.com/aman0101-git/AartiPandeyBusinessStudio

## Tech Stack & Dependencies

- **React** `^18.3.1` (`react`, `react-dom`)
- **Vite** `^6.0.0` (development server and production bundler)
- **Semantic HTML5 & External CSS3** (`src/styles.css` with mobile-first media queries at `320px`, `768px`, and `1024px`)

## Project Structure

```text
Project/
├── index.html
├── package.json
├── public/
│   └── assets/
│       ├── logo.svg
│       └── planning.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── data/
    │   └── services.js
    └── components/
        ├── Header.jsx
        ├── Hero.jsx
        ├── Services.jsx
        ├── RegistrationForm.jsx
        └── Footer.jsx
```

## Key Features

- **Semantic HTML5 Architecture:** Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<ul>`/`<li>`, `<form>`, `<fieldset>`, `<output>`, and `<footer>` with a keyboard skip link and zero generic `<div>` wrappers.
- **Responsive Breakpoints:** Mobile-first base styles with media queries targeting `max-width: 320px` (16px compact padding), `min-width: 768px` (tablet grid and inline nav), and `min-width: 1024px` (two-column hero, three-column service cards, 1200px max content width).
- **Accessible Navigation:** Desktop horizontal links (`Services`, `Registration`, `Get started`) and a mobile `Menu` toggle button with `aria-expanded`, `aria-controls`, and `Escape` key dismissal.
- **Client-Side Registration Validation:** Validates Full name (required, trimmed, minimum 2 characters), Email address (required, valid email format), and Service of interest (required selection). Displays accessible inline field errors (`role="alert"`, `aria-invalid`, `aria-describedby`) and a local-only confirmation message (`role="status"`, `aria-live="polite"`) without sending data externally.

## Local Setup & Development

### Prerequisites

- Node.js 20+ (20.19+ or 22+ recommended) and npm

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Create production build (outputs to dist/)
npm run build

# 4. Preview production build locally
npm run preview
```

## Live Deployment Steps

> **Important:** Do not commit `node_modules/` or `.env` files to Git (both are excluded in `.gitignore`).

### Option 1: Deploy on Vercel (Recommended)

1. Push the `Project` folder contents to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. Confirm build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy** to publish your live HTTPS URL.

### Option 2: Deploy on Netlify

1. Push the `Project` folder contents to a GitHub repository.
2. Sign in to [Netlify](https://app.netlify.com/) and click **Add new site** -> **Import an existing project**.
3. Connect your GitHub repository.
4. Set build configuration:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site** to obtain your live HTTPS URL.
