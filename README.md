# Alam Showkat — portfolio

A bento-grid portfolio with a live 3D particle sphere, a GitHub-powered project
index, contribution heatmap and a ⌘K command palette.

**Live:** <https://alam-showkat.vercel.app>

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
`data/github.json`, which is committed to the repo.

A GitHub Action (`.github/workflows/refresh-github.yml`) refreshes the snapshot
every hour and commits it only when something changed. You can also run it
on demand from **Actions → Refresh GitHub data → Run workflow**. For the commit
to update the live site, connect the repository in Vercel under
**Settings → Git**; Vercel then rebuilds on every push.

To refresh locally:

```bash
npm run fetch:github
```

Auth is required for the contribution calendar and pinned repos. Use a token,
or the GitHub CLI:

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

If Vercel cannot connect the repository, install the Vercel GitHub App for that
account and grant it access to the repo, then use **Settings → Git → Connect
Git Repository** in the project.

The canonical URL defaults to `https://alam-showkat.vercel.app`. When you move to
a custom domain, set `NEXT_PUBLIC_SITE_URL` and redeploy:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

This repository is connected to Vercel on the `main` branch, so every push
deploys to production automatically — including the hourly snapshot commits
from the refresh workflow.

The free Hobby plan covers a personal portfolio. Keep the site personal /
non-commercial, or move to Pro if it becomes a business storefront.

## Get found on Google

The technical side is already in place: `robots.txt` allows crawling, `sitemap.xml`
lists the homepage, the page has a canonical URL, and the layout emits
`Person` / `ProfilePage` structured data with `sameAs` links to GitHub and
lemoGamePad.

1. Open <https://search.google.com/search-console> → **Add property** →
   **URL prefix** → `https://alam-showkat.vercel.app/`.
2. Choose **HTML tag** verification, copy the `content` value.
3. Add it in Vercel under **Settings → Environment Variables** as
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, then redeploy. The meta tag renders
   automatically.
4. Back in Search Console, verify, then open **Sitemaps** and submit
   `sitemap.xml`.
5. Use **URL Inspection** on the homepage and click **Request indexing**.

Indexing usually takes a few days to a few weeks. Backlinks from your GitHub
profile, repo pages and project sites help Google connect the name to the site.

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
