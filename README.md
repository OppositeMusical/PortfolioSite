# Christepher Irving — Portfolio

A single-page personal portfolio built with React and Vite, generated from my resume.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

## Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the Vite dev server           |
| `npm run build`   | Production build into `dist/`       |
| `npm run preview` | Preview the production build        |
| `npm run lint`    | Run oxlint                          |

## Project structure

```
public/
  Christepher_Irving_Resume.pdf   # downloadable resume
  favicon.svg
src/
  data/resume.js                  # all site content lives here
  components/                     # Nav, Hero, About, Experience,
                                  # Projects, Leadership, Contact, Footer
  index.css                       # global styles + theme tokens
  App.jsx
  main.jsx
```

## Editing content

All text — profile, skills, jobs, projects, leadership — lives in
`src/data/resume.js`. Edit that file to update the site; no component changes
needed for ordinary content updates.

To replace the downloadable resume, drop a new PDF into `public/` and update
`profile.resumeUrl` in `src/data/resume.js`.

Theme colors are CSS custom properties at the top of `src/index.css`
(`--bg`, `--accent`, etc.).

## Deploying

`npm run build` outputs a static site to `dist/`, deployable to Netlify,
Vercel, GitHub Pages, Railway, or any static host.

For GitHub Pages under a subpath, set `base` in `vite.config.js`:

```js
export default defineConfig({ plugins: [react()], base: '/PortfolioSite/' })
```

`profile.resumeUrl` already uses `import.meta.env.BASE_URL`, so it follows
whatever `base` is set to.
