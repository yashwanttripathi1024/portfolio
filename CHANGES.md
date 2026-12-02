# v10.1

- Strips: removed the middle black strip; only the top dark banner and the lime strip remain, moved closer together.
- Lab roles: Recruiter is lavender and Collaborator is sky (none match the pink card or the cursor).
- Cursor: ink outline (white in dark mode) instead of blue/lime/orange, so it no longer matches the blue Contact section, lime buttons or pink Lab card.

---

# Final audit (v10)

- Removed the ripple: cursor spotlight on cards/KPIs, the magnetic pull on buttons and the word-repel inside KPI cards. A shared `--mx` variable was being written by two systems and could shove buttons and cards sideways.
- Two crossing strips between Home and Work (black + lime), angles eased to +/-1deg so both stay readable. Fixed `.dark`-only styling that left the strip text unstyled in light mode.
- Collaborator role colour: mint to pink (button and route buttons).
- Lab: picking a role types out the pitch, Stack, Focus and Wins with a caret (screen-reader text stays complete; reduced-motion shows it instantly).
- Scroll progress bar: black rail, neon-lime to light-orange fill with a glowing head, driven by transform for smoothness.
- Audit: theme storage wrapped in try/catch (private mode), Lab flash timer cleaned up, version bumped to 1.0.0.
- Not run here: `npm install`, `npm run lint`, `npm run build` (no network in my sandbox). All files pass a TypeScript syntax check. Run those three before pushing.

---

# Refinement pass — what changed

## Fixes
- Asset paths now resolve on GitHub Pages: `base: './'` in `vite.config.ts` and an `asset()` helper for the resume and project images.
- Nav and logo surface raised from 76% to 94% opacity (new `--nav-bg` token, light and dark) so page text no longer ghosts through.
- One back-to-top button (footer copy removed). Floating Resume removed; Resume stays in the sticky top bar, hero and Contact.
- Link previews: `og:image`, `og:url`, `twitter:image`, canonical link, and a `<noscript>` fallback. New `public/og-image.png`.
- Section ids renamed `#ach` → `#wins` and `#blog` → `#skills`. Old links redirect.

## UX
- "Menu" button renamed "Jump" (it opens the Ctrl/⌘+K palette).
- Selected Lab role keeps its colour, looks pressed-in and shows a tick; buttons expose `aria-pressed`.
- Reduced motion: `MotionConfig`, static hero role text, no custom cursor, no smooth scrolling.
- Native pointer hidden while the custom cursor is active (text inputs keep the I-beam).
- Hero eyebrow now says "Open to internships & hackathons"; location line is just "Lucknow, India".
- Footer: GitHub, LinkedIn and Email links plus year.

## Visual
- In-development cards: "(In Development)" removed from subtitle and tags (the badge and pill already say it); skeleton bars replaced by a dashed blueprint frame and a "Prototype in progress" chip.
- Pinboard colours match the Work cards (CloudGuard lavender, CivicLens sky, FasalSetu yellow).
- Minimum font size 12px (18 declarations raised).
- Tokens merged: one lime (`#ceff42`), one mint hue across light and dark.
- About: two highlighter chips removed (name, university); project chips stay.

## Code and repo
- CivicLens image 1.3 MB PNG → 68 KB WebP.
- Deleted the unused old site copy in `public/assets/aistudio/` (index, script, style) and `.env.example`.
- `package.json`: renamed, removed unused `@google/genai`, `express`, `dotenv`, `lucide-react`, `autoprefixer`, `esbuild`, `tsx`, `@types/express`. `metadata.json` capabilities emptied.
- Added `README.md`.

## Apply
1. Copy these files over your repo folder (keep your `.github/` and `package-lock.json`).
2. Delete: `public/assets/aistudio/index_c669a5ec.html`, `script_52bb5db7.js`, `style_48cbd59a.css`, `image_842866b5.png`, and `.env.example`.
3. Run `npm install` to regenerate `package-lock.json` (needed because dependencies were removed; otherwise `npm ci` in CI will fail).
4. Run `npm run lint`, `npm run build`, `npm run preview` and check the page.
5. Commit and push.
