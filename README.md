# Abdelrahman Mohamed - portfolio

**Live demo:** <https://abdelrahman-mohamed-portfolio.vercel.app/>

A single-page portfolio built with React 18, TypeScript, Vite and Tailwind CSS.

The content comes from his resume: experience, education, certificates, skills and the projects with
their live links.

## Run it

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # static build in dist/
```

## What is where

| Path | Content |
| --- | --- |
| `src/components/Hero.tsx` | Name, one-line role, contact links |
| `src/components/About.tsx` | Short first-person summary |
| `src/components/Projects.tsx` | Project cards with live and repo links |
| `src/components/Experience.tsx` | Roles, newest first |
| `src/components/Skills.tsx` | Skill groups from the resume |
| `src/components/Education.tsx` | Degree and certificates |
| `src/components/Contact.tsx` | Email, LinkedIn, GitHub, location |

Sections are plain React with Tailwind classes: no animation library, no canvas background, so the
page stays light on a phone.
