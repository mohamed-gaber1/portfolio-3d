# portfolio-3d

Mohamed Gaber Ismail's portfolio: React + Vite + TypeScript, with a live three.js
scene in the hero (`@react-three/fiber`). One page, anchor navigation, no router.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

Node 20+ (built on Node 22).

## Deploy to GitHub Pages

The build is configured for the project path `https://mohamed-gaber1.github.io/portfolio-3d/`.
`.github/workflows/deploy.yml` builds and publishes on every push to `main`, so the
link updates by itself after the first setup.

One-time setup, in this order:

1. On GitHub, create a **new public repo** named `portfolio-3d` (no README, no .gitignore).
2. From this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "portfolio-3d: initial site"
   git remote add origin https://github.com/mohamed-gaber1/portfolio-3d.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source = GitHub Actions**.
4. Open the **Actions** tab and wait for the `Deploy to GitHub Pages` run to go green.
5. The site is live at **https://mohamed-gaber1.github.io/portfolio-3d/**.

Every later `git push` to `main` redeploys automatically. Nothing else to run.

### Deploying somewhere else

The base path is the only thing that changes:

```bash
VITE_BASE=/ npm run build                  # user pages or a custom domain
VITE_BASE=/other-repo/ npm run build       # a different project repo
```

## Editing content

Everything readable on the page lives in **`src/data/site.ts`**: name, role, bio,
skills, projects, experience, education, links.

- **Email**: `CONTACT_EMAIL` at the top of that file feeds the contact button and the
  footer. Change it in one place.
- **Projects**: each entry has `name`, `kind`, `blurb`, `stack`, `repo`, optional
  `demo`, and `featured` (the first two render as full-width cards). Order in the
  array is the order on the page.
- **Colours and type**: CSS custom properties at the top of `src/styles/global.css`.
  The accent is `--accent: #0f6b4f`.

## How the 3D is kept cheap

- The scene is a separate lazily imported chunk (`HeroScene`), so first paint never
  waits for three.js. Initial page JS is ~7 KB gzipped; the 3D chunk (~242 KB
  gzipped) loads after.
- `dpr` is capped at 1.7 (1.3 on low-power devices), geometry is hand-built and
  low-poly, and there are no textures or HDR environment files to download.
- Rendering pauses when the hero scrolls out of view (`frameloop="demand"`).
- `prefers-reduced-motion: reduce` disables the canvas entirely and the page falls
  back to a static gradient; the same fallback covers no WebGL, single-core devices
  and `saveData` connections.
- Fonts are self-hosted (`src/assets/fonts`, latin subset, ~100 KB total) so there is
  no third-party request at runtime.

## Structure

```
src/
  components/     Nav, Hero, HeroScene (3D), About, Skills, Projects, Experience, Education, Contact
  data/site.ts    all copy and links
  hooks/          reveal-on-scroll, reduced motion, device capability
  styles/         global.css (tokens, layout), fonts.css
public/           favicon.svg
```
