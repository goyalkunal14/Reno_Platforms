# Notice Board

A simple Notice Board app built with Next.js (Pages Router), Prisma, and a hosted MySQL-compatible database. Supports creating, listing, editing, and deleting notices, with Urgent notices always sorted above Normal ones.

## Tech stack

- **Framework:** Next.js, Pages Router
- **Database access:** Prisma
- **Database:** MySQL-compatible hosted DB (e.g. TiDB Cloud free tier)
- **Styling:** Tailwind CSS

## Running locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root (copy `.env.example`) and set `DATABASE_URL` to your hosted database's connection string.
3. Push the schema to your database:
   ```bash
   npx prisma db push
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000).

## Deploying

1. Push this repo to a public GitHub repository.
2. Import it into Vercel (free/Hobby tier).
3. Add the `DATABASE_URL` environment variable in the Vercel project settings.
4. Deploy. Vercel runs `prisma generate` automatically via the `postinstall` script.

## Notes on the Urgent rule

Notices are fetched with `orderBy: [{ priority: "desc" }, { publishDate: "desc" }]` in `pages/api/notices/index.js`. Because the `Priority` enum is `NORMAL` / `URGENT`, sorting the enum descending places every `URGENT` notice above every `NORMAL` one at the database level — no client-side sorting involved. Ties within a priority are broken by publish date, newest first.

## One thing I'd improve with more time

Real image uploads (e.g. to a hosted object store like Cloudinary or S3) instead of accepting a plain image URL — that would let non-technical users attach a photo directly from the Add/Edit form instead of needing an already-hosted link.

## Where and how AI was used

This project was reviewed and finalized with the help of an AI assistant. I verified the Pages Router structure, Prisma schema, API routes, and Tailwind styling. I also confirmed the app builds successfully with `npm run build` and polished the documentation for local development and Vercel deployment.
