# Yashwant Tripathi — Portfolio

Personal portfolio for Yashwant Tripathi, BCA Cybersecurity & Digital Forensics student at the University of Lucknow.

**Live:** https://yashwanttripathi1024.github.io/portfolio/

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · motion

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # type check
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Where things live

| Path | What it holds |
|---|---|
| `src/data/portfolioData.ts` | All content: projects, pinboard notes, roles, terminal commands, resume path |
| `src/components/` | One component per section (Hero, FeaturedWork, Pinboard, About, WhatsInside, Lab, Skills, Contact) plus the command palette and custom cursor |
| `src/index.css` | Design tokens (colours, shadows, fonts) at the top, then styles per section |
| `public/assets/aistudio/` | Resume PDF and project images |
| `public/og-image.png` | Link-preview image (1200×630) |

## Updating content

- **Add or edit a project:** edit `PROJECTS` in `src/data/portfolioData.ts`. Projects without `gh` and `img` render as "in development" cards.
- **Replace the resume:** swap the PDF in `public/assets/aistudio/` and update `RESUME_URL`.
- **Static files** (images, PDF) are referenced through the `asset()` helper so they resolve under the `/portfolio/` path on GitHub Pages.
