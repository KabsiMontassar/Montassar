# Kebsi Montassar: portfolio

Live at https://kabsimontassar.github.io/Montassar/ (English) and `/fr/` (French).

Next.js static export, TypeScript and GSAP.

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # writes the static site to out/
npm test       # checks the Toolbox logic
```

- Text and projects, in both languages: `src/content.ts`
- The scroll story (portrait, line, scenes, project cards): `src/components/Trace.tsx`
- Everything after it: `src/components/Below.tsx`, with the career chart in `Experience.tsx`
- The `/toolbox/` page: `src/components/Toolbox.tsx`, its logic in `src/tools.ts`
- Colours and curves: `src/app/globals.css`
- Deploy: every push to `main` runs `.github/workflows/deploy.yml`, which publishes `out/` to GitHub Pages.
  The repository's Pages source must be set to **GitHub Actions**.
