# Jetmal Singh – Portfolio

Portfolio website of Jetmal Singh, 3rd-year Software Engineering student (University of Sindh, Jamshoro), Full-Stack Developer and AI Engineer.

**Stack:** React · Vite · JavaScript (ES6+) · Tailwind CSS 4 · Lucide React

## Editing content

All text, links, and images live in `src/data/portfolio.js`. Heart Disease Prediction and Cat and Dog Classification have `github: null` and `demo: null`; add the real URLs there and the buttons appear automatically. The two internship entries are marked "Details to be added" until you fill them in.

## Scripts

- `npm install` – install dependencies
- `npm run dev` – start the development server
- `npm run build` – production build into `dist/`
- `npm run preview` – preview the production build
- `npm run lint` – lint with oxlint

## Structure

```
public/
  assets/            CV (PDF) and static files. Add the real CV here before linking it.
src/
  components/
    layout/          Navbar, MobileNavbar, Footer
    sections/        Hero, About, Skills, Projects, ...
    ui/              Button, SectionHeading and other reusable pieces
  data/              Portfolio content (kept separate from components)
  hooks/             Custom React hooks
  assets/            Images imported by components
  lib/               Small helpers
  App.jsx  main.jsx  index.css
```

## Status

All sections are built. Personal links, the CV, screenshots, and dates are placeholders until you add them (see below).


## Adding your real details

Edit `src/data/portfolio.js`:

- `profile.email`, `profile.github`, `profile.linkedin`: set the real URLs. Until then the buttons show as disabled placeholders.
- `profile.cv`: put your PDF in `public/assets/` and set the path, for example `/assets/Jetmal-Singh-CV.pdf`. Until then the Download CV buttons stay disabled.
- Project `github`, `demo`, and `image` fields: add repository links, live demo links, and screenshot paths (put images in `src/assets` or `public/assets`).
- Experience dates, certificate links, and achievements: replace the "to be added" text.

The contact form validates input in the browser only. No sending service is configured, so no message is delivered. To receive messages, connect a form service later.

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. In Vercel choose "Add New Project" and import the repository.
3. Framework preset: Vite. Build command `npm run build`, output directory `dist`.
4. Deploy.
