# Karinama — Chronicles of the Hand

Monorepo for **karinama.com**: editorial storefront (Next.js) + catalog API (Express + Prisma).

## Structure

| Package | Path | Role |
|---------|------|------|
| `@karinama/web` | `apps/web` | Public site, admin product form, SEO |
| `@karinama/api` | `apps/api` | REST API, Postgres via Prisma |

## Local setup

```bash
cd "/Users/sarthak/Coding practice/karinama"
npm install
npm run db:push
npm run db:seed
npm run dev
```

- Web: http://localhost:3000
- API: http://localhost:4000/health

Copy `apps/api/.env.example` → `apps/api/.env` and `apps/web/.env.example` → `apps/web/.env.local` if needed.

### Admin auth

- **Sign in:** http://localhost:3000/admin → redirects to `/admin/login`
- **Local dev:** set `AUTH_SECRET`, `ADMIN_EMAILS`, `ADMIN_DEV_EMAIL`, and `ADMIN_DEV_PASSWORD` in `apps/web/.env.local` (see `.env.example`)
- **Production:** Google OAuth (`GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`) + `ADMIN_EMAILS` allowlist on Vercel
- **API:** `/api/v1/admin/*` accepts session cookie or optional `x-admin-key` (`ADMIN_API_KEY`) for scripts

## Deploy & domain (karinama.com)

**Full checklist:** [`docs/CONNECT-DOMAIN.md`](docs/CONNECT-DOMAIN.md)

- One **Vercel** project (`apps/web`) serves the site **and** `/api/v1/*`.
- Production needs **Postgres** (e.g. Neon) as `DATABASE_URL` on Vercel — not SQLite.
- **Namecheap:** remove parking redirect/CNAME; add Vercel `A` + `www` CNAME; **keep** Zoho MX/SPF/DKIM.

## Routes

- `/` — immersive hero
- `/kitchen`, `/dining`, `/home-decors` — categories
- `/objects`, `/objects/[slug]` — catalog & dense product pages
- `/artists/[slug]` — artisan profiles
- `/blogs`, `/connect`, `/craft-process`, `/trade`, `/admin`