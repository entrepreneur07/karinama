# Karinama — Chronicles of the Hand

Monorepo for **karinama.com**: editorial storefront (Next.js) + catalog API (Express + Prisma).

## Structure

| Package | Path | Role |
|---------|------|------|
| `@karinama/web` | `apps/web` | Public site, admin product form, SEO |
| `@karinama/api` | `apps/api` | REST API, SQLite/Postgres via Prisma |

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

### Admin (dev)

- Open http://localhost:3000/admin
- Uses `x-admin-key` header (`ADMIN_API_KEY` in API env; mirrored as `NEXT_PUBLIC_ADMIN_API_KEY` for local dev only)

## Deploy & domain (karinama.com)

**Full checklist:** [`docs/CONNECT-DOMAIN.md`](docs/CONNECT-DOMAIN.md)

- One **Vercel** project (`apps/web`) serves the site **and** `/api/v1/*`.
- Production needs **Postgres** (e.g. Neon) as `DATABASE_URL` on Vercel — not SQLite.
- **Namecheap:** remove parking redirect/CNAME; add Vercel `A` + `www` CNAME; **keep** Zoho MX/SPF/DKIM.

## Routes

- `/` — home
- `/chronicles`, `/chronicles/[slug]`
- `/objects`, `/objects/[slug]`
- `/craft-process`, `/trade`, `/admin`