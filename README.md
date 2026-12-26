# Muhammad Noman · Portfolio

Personal portfolio website built with **React, Vite and Tailwind CSS** as the final task of the
**Internee.pk frontend internship** ("Develop the frontend of the website using HTML, CSS, and JS").

It presents my profile as a Computer Engineering student at COMSATS University Islamabad,
Abbottabad Campus (class of 2027): skills, a networking learning path, highlights, projects,
certificates and a contact form.

![Portfolio preview](public/og-image.png)

## How the assignment requirements are met

| Requirement | Where it is implemented |
| --- | --- |
| Responsive layouts for all screen sizes | Mobile-first Tailwind layout in [`src/App.jsx`](src/App.jsx). Checked at 320, 375, 768, 1280 and 1440 px with no horizontal scrolling. |
| Animations and transitions | Scroll-reveal sections ([`Reveal.jsx`](src/components/Reveal.jsx)), staggered project and certificate cards, slider transitions, menu drawer, hover effects ([`index.css`](src/index.css)). All motion is reduced when the visitor's system asks for reduced motion. |
| User-friendly navigation with clear sections | [`Navbar.jsx`](src/components/Navbar.jsx): six labelled sections, the section in view is highlighted, reading-progress bar, skip-to-content link, back-to-top button. |
| Responsive menu | Below 1024 px the links collapse into a hamburger drawer that locks page scroll, closes on link click, on Escape and when the window widens. |
| React components: contact form | [`ContactForm.jsx`](src/components/ContactForm.jsx) |
| React components: slider | [`Carousel.jsx`](src/components/Carousel.jsx): arrows, dots, swipe on touch screens, autoplay with a pause button. |
| React components: dynamic content loading | Projects and certificates are fetched at runtime from [`public/data/`](public/data) through the [`useFetchJson`](src/hooks/useFetchJson.js) hook, with loading skeletons, an error message with a retry button, category filters and a "Show all" toggle ([`DataGrid.jsx`](src/components/DataGrid.jsx), [`Certificates.jsx`](src/components/Certificates.jsx)). |
| Client-side validation | Required fields, a minimum message length, an email format check, errors that clear as soon as a field is fixed, focus moved to the first invalid field, and error messages linked to their fields for screen readers. |

## Tech stack

- React 19 with Vite
- Tailwind CSS 4
- lucide-react icons
- Oxlint for linting

## Run it locally

Requires Node.js 20.19+ or 22.12+ (the versions Vite supports).

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint      # lint the source
```

## Project structure

```
public/
  data/projects.json        project cards (loaded at runtime)
  data/certificates.json    certificates (loaded at runtime)
  favicon.svg, og-image.png
src/
  App.jsx                   page layout and section content
  components/               Navbar, Carousel, DataGrid, Certificates, ContactForm,
                            Reveal, SectionHeading, CopyButton, BackToTop, BrandIcons
  hooks/useFetchJson.js     runtime JSON loading with loading / error / retry states
  index.css                 theme colours, animations, reduced-motion rules
```

To add or edit a project or certificate, change the JSON file in `public/data/`. No code changes are needed.

## Contact form

The site has no backend. The form validates the message in the browser, then the **Open in email
app** button opens the visitor's email client with the subject and message filled in.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project**, import the repository and keep the detected **Vite** settings
   (build command `npm run build`, output folder `dist`).
3. After the first deploy, open `index.html` and change `og:image` to the full URL, for example
   `https://your-project.vercel.app/og-image.png`, so LinkedIn shows the preview image.

## Contact

- Email: [nomanmarwat1028@gmail.com](mailto:nomanmarwat1028@gmail.com)
- LinkedIn: [muhammad-noman-638934335](https://www.linkedin.com/in/muhammad-noman-638934335/)
- GitHub: [nominewgit-hub](https://github.com/nominewgit-hub)
