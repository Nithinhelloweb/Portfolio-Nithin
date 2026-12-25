# Portfolio — Nithinprabu V (Static React + TypeScript)

Pure **static website** portfolio for **Nithinprabu V — Founder @ Nuvam Infotech Pvt Ltd** with **zero server or database required**. Built with **React 18 + Vite + TypeScript + Vanilla CSS** and adapted from the **Portfolio — Tomasz Gajda (Community)** Figma template (CC BY 4.0).

## Features (100% Client-Side)

- **Asymmetric Diagonal Hero**: `NV` geometric monogram, transparent PNG portrait cutout (`hero-portrait.png`) on `#000000`, sharp `#C4C4C4` social tiles, and misty-dusk mobile hero variant
- **Sticky Scroll-Spy Navbar**: Transparent over Hero, solid `#000000` after scroll, active section underlines, and `Escape`-dismissible mobile menu drawer
- **IT BERRIES Banner**: `#1D1D1D` band with tilted `IT` badge watermark & case study modal
- **About Me & Services**: Boxed `6px` title, expandable bio (`EXPLORE` / `SHOW LESS`), `separatorBlack 2` dividers, and `DESIGN` / `DEVELOPMENT` / `MAINTENANCE` 2+1 grid
- **Skills**: Centered 4-column grids (`USING NOW:`, `LEARNING:`, `OTHER SKILLS:`) with 16 custom SVG icons
- **Portfolio**: Misty mountain banner, `#1A1A1A` filter bar (`ALL` / `CODED` / `DESIGNED`), gapless 3×2 grid with touch tap-to-toggle overlays, and `MORE` case study modal
- **Contact Form**: Heavy `5px` L-rule inputs, inline validation, and live character counter — saves inquiries in browser `localStorage` and displays them inside Admin CMS
- **Built-in Static Admin CMS** (`Admin CMS` link in Footer, persisted in `localStorage`):
  - **Stats Bar**: Mode (`STATIC`), Projects, Skills, Unread Messages
  - **Messages**: Filter (`All` / `Unread` / `Read` / `Archived`), search, Read/Unread/Archive/Delete
  - **Profile**: Edit Hero, `NV` logo, portrait upload (auto-compressed Data URL) or URL, IT Berries, About & Services, Contact, Social Links, Footer copyright
  - **Projects**: Create / Edit / Delete, multi-tag (`CODED` & `DESIGNED`), tech stack CSV, image upload/URL, ordering, Featured & Always-show-overlay toggles
  - **Skills**: Create / Edit / Delete with live SVG icon preview & 2-line `\n` labels
  - **Security & Backup**: Local SHA-256 passcode rotation, **Export JSON**, **Import JSON**, and **Reset Defaults**

> **Default Local Admin CMS Login**: `admin@nuvaminfotech.com` / `ChangeMe123!`  
> Because this is a pure static site with no server, Admin CMS edits and contact messages are stored in each browser's `localStorage`. To permanently publish updated content for all visitors, edit `client/src/data/fallback.ts` and redeploy.

## Local Development

```bash
npm run install:all
npm run dev
```

Typecheck & build:
```bash
npm run typecheck
npm run build
```

Output directory: `client/dist/`

## Deploy on Render (Static Site — Free)

1. Go to **dashboard.render.com** → **`+ New`** → **`Static Site`**.
2. Connect **`Nithinhelloweb/Portfolio-Nithin`**.
3. Set:
   - **Branch**: `main`
   - **Root Directory**: *(leave blank)*
   - **Build Command**: `npm run build`
   - **Publish Directory**: `client/dist`
4. Click **Create Static Site**. Zero environment variables and zero database needed!

*(Under **Redirects/Rewrites**, `client/public/_redirects` already provides `/* /index.html 200` for SPA routing.)*

## Attribution

Design layout adapted from **Portfolio — Tomasz Gajda (@nerooc)** on Figma Community, licensed under **CC BY 4.0**. The previous MERN + MongoDB version remains preserved in git history (`f53521a`).
