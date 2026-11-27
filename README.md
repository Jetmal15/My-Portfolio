# Jetmal Singh – Portfolio

Portfolio website of Jetmal Singh, 3rd-year Software Engineering student (University of Sindh, Jamshoro), Full-Stack Developer and AI Engineer.

**Stack:** React · Vite · JavaScript (ES6+) · Tailwind CSS 4 · Lucide React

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

Phase 1 of 6 (project creation and initial setup) complete. `App.jsx` is only a placeholder that proves the toolchain works.

| Phase | Scope |
|---|---|
| 1 | Project creation and initial setup (done) |
| 2 | Design system, layout, reusable UI components |
| 3 | Portfolio sections and project showcase |
| 4 | CV, professional links, contact, functionality |
| 5 | Responsive design, accessibility, testing |
| 6 | GitHub publishing, documentation, Vercel deployment |
