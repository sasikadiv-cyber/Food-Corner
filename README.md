# Foodzone — restaurant landing page (frontend only)

A Next.js 16 (App Router) + React 19 + Tailwind CSS 4 restaurant site for **Food Corner / Foodzone**:
hero, seasonal menu with filters, search dialog, cart drawer with demo checkout, table reservation
planner, visit info and FAQ. There is no backend — orders and reservations are stored in
`localStorage` as a local demo.

## Requirements

- **Node.js 20.9+** (Node 22 LTS recommended — `.nvmrc` is included)
- npm 10+
- An internet connection in the browser (dish photos are served from the Pexels CDN and the
  Manrope webfont from Google Fonts)

## Run it locally

```bash
git clone https://github.com/sasikadiv-cyber/Food-Corner.git
cd Food-Corner
git checkout arena/0e7f6221-food-corner   # branch with the photo + font fixes
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server on port 3000 (hot reload) |
| `npm run build` | Production build (type-checks as part of the build) |
| `npm start` | Serve the production build (run `npm run build` first) |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

## Project layout

```
src/app/            layout, global styles (globals.css, sections.css, rounded.css), /api/health
src/components/     hero/experience shell, menu, cart drawer, search, reservation, visit, FAQ, icons
src/lib/            menu data (photos live here), reservation data, dialog helpers, demo storage
```

## Notes

- Dish photos are remote Pexels URLs in `src/lib/menu-data.ts` (and the dining-room photo in
  `src/components/visit-section.tsx`). `next.config.ts` sets `images.unoptimized` so the browser
  fetches them straight from the CDN — this keeps the site working on hosts that cannot reach
  `images.pexels.com` from the build server. To use your own photography, drop files in `public/`
  and swap the URLs for `/your-file.jpg`.
- `allowedDevOrigins` in `next.config.ts` permits proxied preview hosts (e.g. `*.e2b.app`).
- The `/api/health` route simply returns `{ ok: true, mode: "frontend-only" }`.
