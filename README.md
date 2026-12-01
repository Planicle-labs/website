# Planicle website

Marketing site for Planicle Labs, built with [Astro](https://astro.build) as a fully static site.

## Stack

- Astro 7, static output: the homepage, the Snug product page at `/snug`, 404, sitemap and robots.
- Tailwind CSS 4 through `@tailwindcss/vite` on the homepage and 404. CSS ships as hashed files, not inlined; only the 404 page carries a small style block in its HTML.
- No UI framework on the client. Interactions are small TypeScript modules in `src/scripts/`, with one entry script per page. The 404 page loads none.
- Hero background: the `shaders` library (three.js WebGPU with a WebGL fallback), loaded as a separate chunk after the page has loaded.
- Self-hosted fonts (latin subset) with metric-matched fallbacks. The homepage preloads its above-the-fold fonts; `/snug` preloads its two main ones.
- The homepage photograph is resized at build time with `astro:assets` (sharp).

## Commands

Uses pnpm (see `packageManager` in `package.json`) and Node 22.23.4 or newer.

| Command | What it does |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Dev server at `localhost:4321` |
| `pnpm build` | Production build into `dist/` |
| `pnpm preview` | Serve `dist/` locally. Started by an AI coding agent, it runs in the background; stop it with `pnpm astro preview stop` |
| `pnpm check` | Type-check `.astro` and `.ts` files |
| `pnpm lint` | ESLint |

## Layout

```
src/
  pages/        index.astro, snug.astro, 404.astro, sitemap.xml.ts
  layouts/      BaseLayout.astro (homepage and 404), SnugLayout.astro (/snug only)
  components/   page sections (markup only); components/snug/ for /snug
  scripts/      client behaviour; main.ts is the homepage entry, snug/main.ts the /snug entry
  data/         site metadata, process phases, Snug content and size data
  styles/       global.css (homepage, Tailwind), snug.css (/snug, plain CSS)
  assets/       fonts and images processed by the build
public/         favicons, web manifest, social image, robots.txt; snug/ holds the /snug icons and social image
vercel.json     security headers, cache headers, redirects, build settings
```

## Notes

- The process section renders the first phase on the server. Elements whose classes depend on the active phase carry both variants in `data-on` and `data-off`; `scripts/process.ts` swaps them.
- `scripts/hero-shader.ts` registers the shader layers in drawing order before the renderer starts. Layer ids must not contain `__`, which GLSL reserves, or the WebGL fallback fails to compile.
- The Cal.com embed script loads on the visitor's first interaction on the homepage and `/snug`; any element there with `data-booking` opens the booking modal.
- Security headers and redirects live in `vercel.json`. A move to Cloudflare would need them copied into `public/_headers` and `public/_redirects`.
- `/snug` is isolated from the homepage: its own layout, fonts (Space Grotesk and Space Mono, subset and self-hosted, OFL licences next to the files), plain CSS without Tailwind, and its own script entry. GSAP, ScrollTrigger and Lenis load after the page has loaded, and never when the visitor prefers reduced motion.
- Snug's demo figures: brand chest values come from Snug's reference size database (`src/data/snug.ts`); SAHAJ is a made-up sample store. Keep both labelled as such on the page.
- `scripts/booking.ts` takes a config (theme colours, booking note, link fallback). The homepage calls it with the defaults; `/snug` passes Snug's yellow theme and the note "Snug enquiry from planicle.com/snug".
