# CareSync Client

Responsive telehealth and specialist booking UI built with Next.js App Router, JavaScript, Tailwind CSS v4, HeroUI, Framer Motion, Lucide icons, and Sonner. The visual system follows the approved CareSync design reference.

## Requirements

- Node.js 20.9 or newer
- npm

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Set `MONGODB_URI`, `BETTER_AUTH_SECRET` (at least 32 characters), and
   `BETTER_AUTH_URL` in `.env.local`. Google sign-in also requires
   `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.
4. Start the development server with `npm run dev`.
5. Open `http://localhost:3000`.

Better Auth is available at `/api/auth/*` and stores users and sessions in
MongoDB. The login and registration screens are connected in a later setup
step. Set `ADMIN_SEED_PASSWORD` in `.env.local` and run `npm run seed:admin` to
create `admin@caresync.com`. Booking and payment processing are not implemented.

## Routes

- `/` — Home
- `/doctors` — Specialist directory
- `/departments` — Departments and specialties
- `/how-it-works` — Booking workflow
- `/ai-assistant` — Assistant interface preview
- `/about` — About CareSync
- `/contact` — Contact form preview
- `/login` and `/register` — Authentication UI previews
