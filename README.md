# Jorge Tavares — Portfolio & Open Labs

[![Live Production](https://img.shields.io/badge/Live-jorgetavares.dev%2Fportfolio-cebbef?style=flat-square&logo=vercel&logoColor=18181b)](https://jorgetavares.dev/portfolio)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

Personal engineering portfolio, curated Frontend showcase (`/portfolio`), and live interactive automation Labs (`/labs`) built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

- **Portfolio Showcase:** [jorgetavares.dev/portfolio](https://jorgetavares.dev/portfolio) (PT-BR & EN)
- **Home & Open Labs:** [jorgetavares.dev](https://jorgetavares.dev)

---

## Overview & Frontend Architecture

This application serves two roles: a fast, editorial Frontend showcase for recruiters and engineering leads, and a live execution harness that connects the browser to real server-side n8n automation workflows.

- **Localized App Router (`[locale]`):** Native PT-BR and EN routing (`/pt`, `/en`, `/pt/portfolio`, `/en/portfolio`, `/pt/labs/*`) with locale-aware redirects in `proxy.ts`, localized metadata, OpenGraph tags, and `hreflang` sitemap entries.
- **Curated `/portfolio` Showcase:** Responsive 3×3 grid of 9 production projects across `3D & Interactive`, `Landing Pages`, and `Systems & Web Apps`, featuring live category filtering, optimized WebP thumbnails, and accessible Architecture Breakdown modals (`@base-ui/react` Dialog) for private/client repositories.
- **Interactive n8n Labs (`/api/labs/[slug]`):** Server-side API routes with Zod validation, structured JSON contracts, timeout handling, and deterministic fallback responses so recruiters can test lead qualification, support triage, and workflow visualization safely in the browser.
- **Performance & Accessibility:** Static Site Generation (`SSG`) for all content routes, Geist Sans / Geist Mono typography, keyboard command palette (`Cmd/Ctrl + K`), skip-links, and mobile-first responsive CSS.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling & UI:** Tailwind CSS v4, `@base-ui/react`, Lucide icons, custom CSS design tokens
- **Validation & APIs:** Zod, Next.js Route Handlers (REST), n8n webhooks
- **Deployment:** Vercel

---

## Running Locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000/portfolio](http://localhost:3000/portfolio) in your browser.

To run a production typecheck and build:

```bash
npx tsc --noEmit
pnpm build
```
