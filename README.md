# Portfolio — Nithinprabu V (MERN Stack + TypeScript)

Full-stack **MERN + TypeScript** portfolio website & CMS for **Nithinprabu V — Founder @ Nuvam Infotech Pvt Ltd**, adapted from the **Portfolio — Tomasz Gajda (Community)** Figma template (CC BY 4.0).

## Features

- **Frontend (`client/` — React 18 + Vite + TypeScript + Vanilla CSS)**
  - Asymmetric diagonal split Hero (`49.7%` → `40.3%`) with transparent PNG cutout portrait (`hero-portrait.png`), `NV` geometric monogram logo, and misty-dusk mobile hero variant
  - Sticky scroll-aware navbar with active-section scroll-spy highlighting & `Escape`-dismissible mobile menu drawer
  - **IT BERRIES** dark `#1D1D1D` panel with tilted `IT` badge watermark & case study modal
  - **ABOUT ME** radial-gradient surface, boxed `6px` title, expandable bio, `separatorBlack 2` divider, and 2+1 service cards (`DESIGN`, `DEVELOPMENT`, `MAINTENANCE`)
  - **SKILLS** 4-column centered grids (`USING NOW:`, `LEARNING:`, `OTHER SKILLS:`) with 16 custom SVG icons
  - **PORTFOLIO** misty mountain banner, `#1A1A1A` filter bar (`ALL` / `CODED` / `DESIGNED`) querying `/api/projects`, gapless 3×2 grid with touch tap-to-toggle overlay, case study modal, and closing bar
  - **CONTACT** form with heavy `5px` L-shaped borders, inline validation, live character counter, and MongoDB persistence
  - **FOOTER** `#1A1A1A` band with `BACK TO TOP`, 4 outlined social icons, copyright & full **Admin CMS** trigger

- **Backend (`server/` — Node.js + Express + Mongoose + Zod + JWT + TypeScript)**
  - Public endpoints: `GET /api/health`, `GET /api/portfolio`, `GET /api/profile`, `GET /api/skills`, `GET /api/projects?tag=all|coded|designed`, `GET /api/projects/:slug`, `POST /api/contact`
  - Security: Helmet headers, CORS, Zod request validation, JWT auth, bcrypt hashing, and in-memory rate limiting on `/api/contact` and `/api/admin/login`
  - Full **Admin CMS** endpoints (`/api/admin/*`, Bearer JWT required):
    - `GET /api/admin/stats` — Live DB status & counts
    - `GET /api/admin/messages?status=...`, `PATCH /api/admin/messages/:id`, `DELETE /api/admin/messages/:id` — Filterable inquiry inbox (unread/read/archived)
    - `PATCH /api/admin/profile` — Full Hero, IT Berries, About, Services, Contact, Social Links & Footer editor
    - `POST / PUT / DELETE /api/admin/projects` — Multi-tag (`coded`/`designed`), tech stack, ordering, case study, and overlay controls (409 on duplicate slug)
    - `POST / PUT / DELETE /api/admin/skills` — Full create/edit/delete with live SVG icon picker
    - `POST /api/admin/upload` — Validated PNG/JPEG/WebP image uploads (≤ 5 MB) served at `/uploads`
    - `POST /api/admin/change-password` — Admin password rotation
    - `GET /api/admin/export` — Downloadable JSON backup snapshot

## Quick Start

1. **Install dependencies**
   ```bash
   npm run install:all
   ```

2. **Start MongoDB** (Docker)
   ```bash
   docker compose up -d
   ```

3. **Configure environment**
   ```bash
   cp server/.env.example server/.env
   ```

4. **Seed MongoDB**
   ```bash
   npm run seed
   ```

5. **Run in development**
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

6. **Typecheck, build & run production**
   ```bash
   npm run typecheck
   npm run build
   npm start
   ```

## Admin CMS

Click **Admin CMS** in the footer and sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `server/.env` (defaults in `server/.env.example`: `admin@portfolio.local` / `ChangeMe123!`).

## Attribution

Design layout adapted from **Portfolio — Tomasz Gajda (@nerooc)** on Figma Community, licensed under **CC BY 4.0**.
