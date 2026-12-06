# Connect karinama.com (Namecheap → Vercel)

Single Vercel project hosts **both** the storefront and `/api/v1/*` (no separate API host required).

## 1. Production database (required)

SQLite does not work on Vercel. Use **Neon** (free):

1. Create a project at [neon.tech](https://neon.tech).
2. In **Connect**, copy both strings: **pooled** → `DATABASE_URL` (app + Prisma Neon adapter), **direct** → `DIRECT_URL` (local `db:push` only), each with `?sslmode=require`.
3. From your machine, with `DATABASE_URL` set to Neon (if you skip push/seed, the site shows a server error — tables missing):

   ```bash
   cd "/Users/sarthak/Coding practice/karinama"
   npm run db:push -w @karinama/api
   npm run db:seed -w @karinama/api
   ```

## 2. Deploy to Vercel

1. Push this repo to GitHub or import the folder (see below for first-time git).
2. [vercel.com/new](https://vercel.com/new) → Import repo.
3. **Root Directory:** `apps/web`
4. **Environment variables** (Production):

   | Name | Value |
   |------|--------|
   | `DATABASE_URL` | Neon pooled connection string |
   | `DIRECT_URL` | Neon direct connection string |
   | `AUTH_SECRET` | `openssl rand -base64 32` |
   | `ADMIN_EMAILS` | Comma-separated admin emails |
   | `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth (callback `/api/auth/callback/google`) |
   | `ADMIN_API_KEY` | Optional — scripts only, not browser |
   | `NEXT_PUBLIC_SITE_URL` | `https://karinama.com` |

5. Deploy.

## 3. Add domain in Vercel

1. Project → **Settings → Domains**
2. Add `karinama.com` and `www.karinama.com`
3. Vercel shows exact DNS records to use.

## 4. Namecheap Advanced DNS

**Keep unchanged** (Zoho mail):

- MX records → `mx.zoho.in`, `mx2.zoho.in`, `mx3.zoho.in`
- TXT `@` SPF → `v=spf1 include:zoho.in ~all`
- TXT `zmail._domainkey` → DKIM from Zoho

**Remove** (parking blocks the site):

- URL Redirect Record `@` → `http://www...`
- CNAME `www` → `parkingpage.namecheap.com`

**Add** (typical Vercel values — confirm in your Vercel domain panel):

| Type | Host | Value |
|------|------|--------|
| **A** | `@` | `76.76.21.21` |
| **CNAME** | `www` | `cname.vercel-dns.com` |

If Namecheap shows a conflict on `@`, use Vercel’s recommended **ALIAS/ANAME** for apex or redirect `www` as primary and CNAME only `www` (set Vercel to redirect `karinama.com` → `www.karinama.com`).

Propagation: 5 minutes–48 hours.

## 5. Verify

- https://karinama.com loads the site
- https://karinama.com/api/v1/chronicles returns JSON
- Email: send test to `sarthak@karinama.com` (unchanged if MX untouched)

## Local dev after Postgres switch

Point `apps/web/.env.local` and `apps/api/.env` `DATABASE_URL` to the same Neon branch, or run a local Postgres instance.