# CareSync Client

Responsive telehealth and specialist booking UI built with Next.js App Router, JavaScript, Tailwind CSS v4, HeroUI, Framer Motion, Lucide icons, and Sonner. The visual system follows the approved CareSync design reference.

## Requirements

- Node.js 20.19 or newer
- npm

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Set `MONGODB_URI`, a random `BETTER_AUTH_SECRET` (at least 32 characters), and
   `BETTER_AUTH_URL` in `.env.local`. Google sign-in also requires
   `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.
4. Start the development server with `npm run dev`.
5. Open `http://localhost:3000`.

Better Auth is available at `/api/auth/*` and stores users and sessions in
MongoDB. Login and registration use Better Auth; Google sign-in is enabled when
its OAuth credentials are configured. Set `ADMIN_SEED_PASSWORD` in `.env.local`
and run `npm run seed:admin` to create `admin@caresync.com`. Run `npm test` for
registration and password policy tests. Booking uses live MongoDB doctor slots;
checkout redirects to SSLCommerz Sandbox. Configure `SSLCZ_STORE_ID`,
`SSLCZ_STORE_PASSWORD`, and a publicly reachable `SERVER_PUBLIC_URL` in
`server/.env` to test checkout. Sandbox callbacks cannot reach `localhost`;
use a public HTTPS deployment or tunnel.

## Routes

- `/` — Home
- `/doctors` — Search verified MongoDB profiles by department, location, fee, and rating
- `/book/[doctorId]` — Select an available slot and request an appointment
- `/payment/success`, `/payment/fail`, `/payment/cancel` — Validated checkout results
- `/departments` — Departments and specialties
- `/how-it-works` — Booking workflow
- `/ai-assistant` — Assistant interface preview
- `/about` — About CareSync
- `/contact` — Contact form preview
- `/login` and `/register` — Email/password and Google login, registration
- `/dashboard/patient` — Appointments, payment receipts, prescriptions, and consultation notes
- `/dashboard/operator` — Doctor profile, slots, patient queue, consultation documents, and analytics
- `/dashboard/admin` — Doctor verification, role management, platform analytics, and payment audit
- `/profile` — Edit your name, phone, bio, and avatar

Avatar uploads are proxied through Express; configure `IMGBB_API_KEY` in
`server/.env`. This keeps the ImgBB credential out of browser code.
