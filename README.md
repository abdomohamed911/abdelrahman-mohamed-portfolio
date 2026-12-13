# abdelrahman-mohamed-portfolio

The portfolio site for Abdelrahman Mohamed, served from this repo on Vercel at
https://abdelrahman-mohamed-portfolio.vercel.app/ and on GitHub Pages at
https://abdomohamed911.github.io/abdelrahman-mohamed-portfolio/.

The finished site is checked in as plain static files under `site/`. `npm run build`
copies `site/` to `dist/`, which is what both hosts publish, so there is no bundler step
and nothing to install.

## Commands

- `npm run build` writes `dist/`
- `npm run dev` serves `site/` at http://localhost:8080
- `npm run preview` serves `dist/`

## Layout

- `site/index.html` plus `site/assets/` are the built page and its bundle
- `site/character.webp`, `site/objects/`, `site/projects/`, `site/shots2/` are its images
- `vercel.json` pins the build command and the `dist` output directory
