# CareSync Client

Responsive telehealth and specialist-booking platform built with Next.js App
Router, JavaScript, Tailwind CSS v4, HeroUI, Framer Motion, Lucide icons, and
Sonner. The interface follows the approved CareSync design reference.

## Project status

- Live URL: to be added after deployment
- Test logins:
  - Admin: `admin@caresync.com` / `Admin@1234`
  - Doctor/Operator: `doctor@caresync.com` / `Doctor@1234`
  - Patient: `patient@caresync.com` / `Patient@1234`
- The directory, appointments, profiles, and dashboards require the Express
  server and MongoDB to be configured.

## Local setup

1. Install Node.js 20.19 or newer and npm.
2. From this folder, run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_API_URL` to the Express API base, normally
   `http://localhost:4000/api`. Set `MONGODB_URI` to the same `caresync_auth`
   database used by the server, a random `BETTER_AUTH_SECRET` of at least 32
   characters, and `BETTER_AUTH_URL=http://localhost:3000`.
5. Configure Google OAuth with `GOOGLE_CLIENT_ID` and
   `GOOGLE_CLIENT_SECRET` if Google sign-in is needed. Use the Better Auth
   callback URL shown for the configured auth origin.
6. Start the server in a second terminal, then run `npm run dev`.
7. Open `http://localhost:3000`.

Better Auth serves `/api/auth/*`. To create `admin@caresync.com`, set a private
`ADMIN_SEED_PASSWORD` in `.env.local` and run `npm run seed:admin`. Never commit
`.env.local` or share its credentials.

## Features and routes

- `/` — animated search hero, verified MongoDB specialists, departments,
  workflow, database metrics, and consented patient stories when available.
- `/doctors` and `/departments` — live, verified clinician search and
  department listings with empty states.
- `/book/[doctorId]` — select a live slot, describe the visit, and start
  SSLCommerz Sandbox checkout.
- `/payment/success`, `/payment/fail`, `/payment/cancel` — payment status
  screens; success is shown only after the server confirms a paid record.
- `/about`, `/contact`, `/how-it-works` — platform standards, clinic directory,
  persisted support tickets, emergency information, and booking guidance.
- `/ai-assistant` — Gemini-powered care navigation, with emergency handling
  and a medical disclaimer.
- `/login`, `/register` — email/password and optional Google sign-in.
- `/dashboard/patient` — appointments, payment history/receipts, prescriptions,
  and consultation notes.
- `/dashboard/operator` — profile verification, slots, patient queue,
  prescriptions, notes, and analytics.
- `/dashboard/admin` — clinician verification, role management, analytics,
  and payment audit.
- `/profile` — account details, phone, bio, billing address, and avatar upload.

Avatar upload uses the server-side ImgBB proxy; the key stays in `server/.env`.
Checkout requires `SSLCZ_STORE_ID`, `SSLCZ_STORE_PASSWORD`, and a publicly
reachable `SERVER_PUBLIC_URL` in `server/.env`. SSLCommerz cannot call a local
`localhost` callback; use a public HTTPS deployment or tunnel for sandbox
testing. Gemini requires a server-side `GEMINI_API_KEY`; symptom text is sent
to Google for processing with interaction storage disabled. Do not enter
identifying or emergency information.

## Deployment

Deploy this folder as a Next.js project on Vercel (the project root is this
directory) and set the production variables from `.env.example`. In particular,
set `NEXT_PUBLIC_API_URL` to the Render server origin ending in `/api`, and set
the auth URL and MongoDB URI to production values.

The Express service has a Render blueprint at `server/render.yaml`. Set
`CLIENT_URL` on Render to the exact Vercel origin, and set the matching
`BETTER_AUTH_JWKS_URL`, issuer, and audience. Do not add wildcard CORS origins
or rewrite Next.js routes to Express.

## Checks

- `npm run lint`
- `npm test`
- `npm run build`

## Official integration references

- [Better Auth](https://www.better-auth.com/docs)
- [Google Gemini Interactions API](https://ai.google.dev/gemini-api/docs/interactions)
- [Google Gemini models](https://ai.google.dev/gemini-api/docs/models)
- [SSLCommerz developer portal](https://developer.sslcommerz.com/doc/v4/)
