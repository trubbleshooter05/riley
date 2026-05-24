# Riley OKR — Home Services Missed-Call SaaS

A Next.js + Nextra docs site that turns the new SaaS direction into a daily
operating system: a homepage that tells you what to do today, a `/okr` command
center, and one page per phase of the 90-day plan.

## The Idea (one paragraph)

A productized fix for the three places HVAC, plumbing, and electrical shops
already on Jobber or Housecall Pro leak revenue:

1. **Missed inbound calls** (after-hours, on-job, lunch hours) →
   instant SMS text-back within 60 seconds.
2. **Web form / LSA / Yelp leads** → speed-to-lead reply in under 2 minutes.
3. **Unsold estimates** → automated Day 1 / 3 / 5 / 10 follow-up sequence.

Start as a done-for-you service for 3–15 employee shops. Productize as the same
five workflows ship 20+ times. Flip to SaaS once activation is repeatable.

## Structure

- `Riley_OKR_Execution_System/` — source-of-truth markdown for every page.
- `pages/` — Nextra docs site that renders the deliverables with navigation and
  redirects.
- `scripts/check-links.mjs` — fails the build if any internal Markdown link is
  broken or any raw `.md` link sneaks in.
- `next.config.mjs` — Nextra config plus redirects from legacy
  `_Underscore_Case.md` URLs to clean kebab-case routes.

## Local Dev

```bash
npm install
npm run dev -- -p 3002
```

Then open [http://localhost:3002](http://localhost:3002).

`npm run build` only compiles the site — it does **not** start a server.
After a production build, serve it with:

```bash
npm run start -- -p 3002
```

Default port is 3000 if you omit `-p`.

## Validate

```bash
npm run check:links   # fails on broken internal links + raw .md leaks
npm run build         # full production build
```

Both must pass before pushing.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, click **New Project → Import**.
3. Framework preset: **Next.js** (auto-detected).
4. Build command: `npm run build`.
5. Output directory: default.
6. Click **Deploy**.

Subsequent pushes to `main` (or your default branch) auto-deploy.

## Legacy URL Redirects

Old underscore-style URLs are redirected to the clean kebab-case routes. Both of
these resolve to the same page:

- `/okr/11_Execution_Dashboard` → `/okr/11-execution-dashboard`
- `/okr/11_Execution_Dashboard.md` → `/okr/11-execution-dashboard`

Redirects are defined in `next.config.mjs` and apply to every numbered file in
`Riley_OKR_Execution_System/`.

## Editing Content

- The site reads from `pages/`. To edit a section, edit the matching `.mdx`
  file inside `pages/okr/`.
- If you change a filename, update `pages/okr/_meta.json` so the sidebar order
  stays correct, and add a redirect in `next.config.mjs` if the old URL was
  shared anywhere.
- Internal links must use site routes like `/okr/11-execution-dashboard`. Do
  **not** link to raw `.md` files — `npm run check:links` will fail.

## What Gets Published

The site only publishes files inside `pages/`. Private research files
(`*.pdf`, `extracted_sources/`, `answers.txt`, `fathom.txt`) are ignored by
`.gitignore` and never deployed.
