# Northumbria Way Pharmacy Website — Staging

This started as a static mirror of `https://www.northumbriawaypharmacy.com/` and has since been
edited as a **staging build for the Weight Loss Treatment page redesign**. Nothing here has been
pushed to the live site yet — review it, then deploy to Vercel when ready.

Captured/original:

- Main `index.html`
- All sitemap routes as route-folder `index.html` files
- Built JavaScript and CSS assets from `/assets/`
- Logo, favicon, sitemap and robots file
- Cloudinary-hosted service/hero images copied into `cloudinary/`

## What changed in this staging build

- `services/weight-loss-treatment/` — full content rebuild (hero, treatment carousel, real
  Mounjaro/Wegovy pricing tables, what's-included, patient journey, local clinic section,
  testimonials, FAQ, sticky mobile CTA). Same branding/colours/fonts/header/footer as the rest
  of the site. See `assets/WeightLossTreatment-D7MR7Agw.js` and
  `assets/weight-loss-extra.css`.
  - The hero photo was removed at the client's request (looked AI-generated) — the hero is now
    text-only; the real pharmacy storefront photo is still used further down the page.
  - Testimonials on this page are placeholder copy, not real Google reviews — swap these for
    real reviews before launch. No AggregateRating/Review schema was added since the real
    Google rating wasn't available — add it once you have the real numbers.
- `services/weight-loss-treatment/wegovy-tablets-waiting-list/` — new page + route with a
  waiting-list form (first name, surname, DOB, email, phone, required consent checkbox). See
  `assets/WegovyTabletsWaitingList.js`.
- `assets/index-CZp5XzdT.js` — the main app bundle's client-side router was patched to add the
  new waiting-list route (`WegovyWaitlistLazy` lazy import + one new `<Route>` entry). This is
  hand-edited minified code, not a rebuild from source — see below.
- `api/send-waitinglist-email.js` — **new, needs configuring**. The waiting-list form POSTs to
  `/api/send-waitinglist-email`, matching the same pattern the existing Contact page uses to
  POST to `/api/send-contact-email`. This clone doesn't include that function's real source
  (only the built frontend was ever captured), so this is a fresh Nodemailer/SMTP implementation
  standing in for it. **Before this form will actually send email, set these environment
  variables in the Vercel project:**
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` (optional)
  - Or better: ask whoever built `send-contact-email` originally what service it actually uses
    (Resend, SendGrid, etc.) and swap the transport in `api/send-waitinglist-email.js` to match,
    so both forms send mail the same way.
  - Run `npm install` before deploying so the `nodemailer` dependency in `package.json` resolves.

## Run locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`. Note: the waiting-list form's email submission will fail
locally (`fetch` to `/api/...` 404s) since `python -m http.server` doesn't run serverless
functions — that only works once deployed to Vercel (or via `vercel dev`).

## Deploying

This repo is structured for Vercel: static files at the root, serverless functions in `/api`.
Push to GitHub, import the repo in Vercel, and it should deploy with no extra config beyond the
environment variables above.

## Notes

- The live site is a React/Vercel single-page app; only the built output was ever recoverable,
  not the original JSX source — so page edits in this repo were made directly against the
  compiled JS bundles (`assets/*.js`), matching the existing code's structure/conventions rather
  than rewriting it from scratch.
- External booking, WhatsApp, Facebook, Google Maps and Square links remain external.
- The live site references `og-image.jpg`, but that file currently returns 404. A local
  replacement was generated from the pharmacy logo so the clone includes the referenced asset.

