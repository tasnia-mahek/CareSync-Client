import Link from "next/link";
import { HeartPulse } from "lucide-react";

const footerLinks = [
  { label: "Find Specialists", href: "/doctors" },
  { label: "Departments", href: "/departments" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="bg-lilac">
      <div className="site-container flex flex-col justify-between gap-8 py-10 sm:flex-row sm:items-center">
        <div className="max-w-[440px]">
          <Link
            aria-label="CareSync home"
            className="inline-flex items-center gap-2 text-xl font-extrabold tracking-[-0.05em] text-ink"
            href="/"
          >
            <HeartPulse aria-hidden="true" className="text-plum" size={22} />
            CareSync
          </Link>
          <p className="mt-3 text-sm leading-6 text-muted">
            Health information on CareSync is for general guidance and does not
            replace professional medical advice, diagnosis, or treatment.
          </p>
          <small className="mt-3 block text-xs text-muted">
            © 2026 CareSync. All rights reserved.
          </small>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {footerLinks.map((item) => (
            <Link
              className="text-sm font-semibold text-ink transition-colors hover:text-plum"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
          <a
            aria-label="CareSync on X"
            className="inline-flex size-9 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-plum hover:text-white"
            href="https://x.com"
            rel="noreferrer"
            target="_blank"
          >
            <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.9 2h3.3l-7.2 8.3L23.5 22h-6.6l-5.2-6.8L5.7 22H2.4l7.7-8.8L2 2h6.8l4.7 6.2zm-1.2 18h1.8L7.8 3.9H5.9z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
