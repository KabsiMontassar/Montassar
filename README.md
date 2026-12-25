# Kebsi Montassar: portfolio

Live at https://kabsimontassar.github.io/Montassar/ (English) and `/fr/` (French).

Next.js static export, TypeScript, Motion and Lenis.

```bash
npm install
npm run dev    # http://localhost:3000/Montassar
npm run build  # writes the static site to out/
```

- Text, projects and skills: `src/content.ts`
- Styles: `src/app/globals.css`
- Deploy: every push to `main` runs `.github/workflows/deploy.yml`, which publishes `out/` to GitHub Pages.
  The repository's Pages source must be set to **GitHub Actions**.
