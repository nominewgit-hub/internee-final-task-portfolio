# Muhammad Noman · Portfolio

**Final task of the Internee.pk Frontend Internship.** A responsive portfolio built with
React, Vite and Tailwind CSS.

**Live demo:** https://nominewgit-hub.github.io/internee-final-task-portfolio/

![Portfolio preview](public/og-image.png)

## What it includes

- **Responsive layout** for phones, tablets and desktops, with a mobile menu
- **Animations** on scroll, hover and page transitions (reduced for users who prefer less motion)
- **Navigation** with the current section highlighted and a reading progress bar
- **Project list** loaded at runtime, with category filters and a "Show all" toggle
- **Highlights slider** with arrows, dots, swipe and pause
- **Contact form** with client-side validation and a choice of recipient email

## Assignment tasks

| # | Task | Code | Live demo |
| --- | --- | --- | --- |
| 1 | Personal introduction page | [Repository](https://github.com/nominewgit-hub/internee-task-1-Introduce-Yourself) | [Open](https://nominewgit-hub.github.io/internee-task-1-Introduce-Yourself/) |
| 2 | Weather app | [Repository](https://github.com/nominewgit-hub/Weather-App) | [Open](https://nominewgit-hub.github.io/Weather-App/) |
| 3 | Drag and drop image picker | [Repository](https://github.com/nominewgit-hub/Drag-Drop-File-Uploader) | [Open](https://nominewgit-hub.github.io/Drag-Drop-File-Uploader/) |
| Final | This portfolio | this repository | [Open](https://nominewgit-hub.github.io/internee-final-task-portfolio/) |

## Run it locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Edit the content

- Projects: `public/data/projects.json`
- Certificates: `public/data/certificates.json`
- Text and sections: `src/App.jsx`

## Deployment

Pushing to `main` runs the workflow in `.github/workflows/deploy.yml`, which builds the site and
publishes it to GitHub Pages.
