# Daily Origins — Off Sugar

Marketing + e-commerce site for Off Sugar (1:1 monk fruit & erythritol sweetener). Next.js 16 (App Router), Tailwind v4, Framer Motion, Zustand cart, Prisma/SQLite, Razorpay checkout.

## Run locally

```bash
npm install
npx prisma migrate dev   # creates prisma/dev.db
npm run dev
```

Open http://localhost:3000.

## Environment variables (`.env`)

```
DATABASE_URL="file:./dev.db"
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

If `RAZORPAY_KEY_ID`/`RAZORPAY_KEY_SECRET` are left blank, checkout falls back to a **Cash-on-Delivery mode**: orders are recorded directly with status `COD` so you can test the full cart → checkout → confirmation flow without a payment gateway. Add real keys from the [Razorpay dashboard](https://dashboard.razorpay.com/app/keys) to enable live online payment — no code changes needed.

## Before going live

- [ ] Swap `ProductPouch` illustration and hero art for real product photography (`src/components/icons/ProductPouch.tsx`)
- [ ] Replace placeholder business details in the footer and `/legal/*` pages — company legal name, GSTIN, FSSAI license number, registered address, grievance officer
- [ ] Add real Razorpay production keys and switch `DATABASE_URL` to a persistent database (SQLite is dev-only)
- [ ] Update phone/email placeholders (currently `+91 00000 00000`, `hello@dailyorigins.in`)
- [ ] Point the domain in `metadataBase` (`src/app/layout.tsx`) at your real domain
- [ ] Have the legal pages reviewed before publishing

## Structure

- `src/app` — routes (App Router)
- `src/components` — shared UI
- `src/lib` — cart store (Zustand), product data, Prisma client, Razorpay client
- `prisma/schema.prisma` — `Order` and `ContactMessage` models

## Deploy

Deploys cleanly to [Vercel](https://vercel.com/new). Swap SQLite for Postgres (e.g. Vercel Postgres, Supabase, Neon) before deploying — SQLite's local file won't persist on serverless hosting.
