# Koina's Dreamy Birthday Storybook ❤️

An interactive, eight-chapter romantic birthday web experience built for **Koina** with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy

- **Vercel**: Connect the repository (or run `npx vercel`), set build command `npm run build` and output directory `dist`.
- **GitHub Pages**: `vite.config.ts` already uses `base: './'`. Run `npm run build` and publish the `dist/` folder (e.g., via `gh-pages` or GitHub Actions).
