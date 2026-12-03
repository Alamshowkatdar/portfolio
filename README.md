# Alam Showkat — portfolio

A bento-grid portfolio with a live 3D particle sphere, a GitHub-powered project
index, contribution heatmap and a ⌘K command palette.

**Live:** <https://portfolio-navy-zeta-pnjh2sc9tf.vercel.app>

Built with **Next.js 15**, **Tailwind CSS** and zero UI libraries.

## Highlights

- **3D particle sphere** — hand-written canvas renderer (no three.js), mouse
  parallax, theme-aware colours, respects `prefers-reduced-motion`.
- **Real GitHub data** — repositories, languages, stars, streaks and a 52-week
  contribution graph, pulled into a build-time snapshot.
- **Command palette** (`⌘K` / `Ctrl+K`) — jump to sections, open any repo,
  toggle the theme, copy the page link.
- **Bento overview** — profile, stats, heatmap, languages, current project,
  recent pushes and contact in one screen.
- **Filterable projects** — generated from the snapshot, with curated copy for
  the flagship work.
- **Dark / light theme** with no flash on load.
- **Dynamic OG image**, sitemap, robots and favicon.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Refresh the GitHub snapshot

The site never calls the GitHub API at runtime. It reads
`data/github.json`, which is committed to the repo. Refresh it whenever you
want the portfolio to reflect new repos, stars or contributions:

```bash
npm run fetch:github
```

Auth is optional but recommended (raises rate limits and enables the
contribution calendar + pinned repos):

```bash
GITHUB_TOKEN=ghp_xxx npm run fetch:github
# or, if the GitHub CLI is logged in:
gh auth login
npm run fetch:github
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset is detected automatically (**Next.js**). No build tweaks.
4. Deploy. Add your custom domain under **Settings → Domains**.

The canonical URL is detected automatically from Vercel's
`VERCEL_PROJECT_PRODUCTION_URL`. Only set `NEXT_PUBLIC_SITE_URL` when you use a
custom domain:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Redeploy after adding it so the canonical/OG tags pick it up.

The free Hobby plan covers a personal portfolio. Keep the site personal /
non-commercial, or move to Pro if it becomes a business storefront.

## Customise

| What | Where |
| --- | --- |
| Name, bio, links, principles, featured projects | `lib/site.ts` |
| Site URL / metadata | `.env` + `app/layout.tsx` |
| Colours, fonts, spacing | `app/globals.css`, `tailwind.config.ts` |
| GitHub handle | `scripts/fetch-github.mjs` (`GITHUB_USERNAME`) |
| Project copy | `lib/site.ts` → `featured` |

## Structure

```
app/
  layout.tsx           fonts, metadata, theme boot script
  page.tsx             page composition
  globals.css          design tokens + utilities
  opengraph-image.tsx  generated social card
components/
  Hero.tsx             headline, stats, 3D sphere
  ParticleSphere.tsx   canvas renderer
  Bento.tsx            overview grid
  Projects.tsx         filterable project cards
  CommandPalette.tsx   ⌘K navigation
  ...
data/github.json       committed GitHub snapshot
scripts/fetch-github.mjs
lib/site.ts            site content
lib/github.ts          snapshot types + helpers
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run fetch:github` | Refresh `data/github.json` |
