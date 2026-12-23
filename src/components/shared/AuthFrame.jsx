import Link from "next/link";
import { HeartPulse } from "lucide-react";

export function AuthFrame({
  eyebrow,
  title,
  description,
  alternatePrompt,
  alternateLabel,
  alternateHref,
  children,
}) {
  return (
    <section className="site-container py-10 sm:py-14">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-line bg-white shadow-[0_16px_48px_rgba(42,20,48,0.10)] lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="hidden flex-col justify-between bg-[linear-gradient(145deg,#2a1430,#6b2d6b)] p-8 text-white lg:flex">
          <Link
            aria-label="CareSync home"
            className="inline-flex items-center gap-2 text-xl font-extrabold tracking-[-0.05em]"
            href="/"
          >
            <HeartPulse aria-hidden="true" size={23} />
            CareSync
          </Link>
          <div className="py-10">
            <p className="eyebrow !text-gold">Specialist care, made clearer</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.05em]">
              A calmer way to plan your next visit.
            </h2>
            <p className="mt-4 text-sm leading-6 text-white/75">
              Explore sample specialist profiles and learn how CareSync is
              designed to help you find care.
            </p>
          </div>
          <p className="text-xs leading-5 text-white/60">
            Sign in securely to continue to your CareSync account.
          </p>
        </aside>
        <div className="p-5 sm:p-8 lg:p-10">
          <Link
            className="inline-flex items-center gap-2 text-lg font-extrabold tracking-[-0.05em] text-plum lg:hidden"
            href="/"
          >
            <HeartPulse aria-hidden="true" size={21} />
            CareSync
          </Link>
          <div className="mt-7 lg:mt-0">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-2 text-2xl font-extrabold tracking-[-0.05em] text-ink sm:text-3xl">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
          </div>
          <div className="mt-6">{children}</div>
          <p className="mt-6 text-center text-sm text-muted">
            {alternatePrompt}{" "}
            <Link
              className="font-bold text-plum hover:text-ink"
              href={alternateHref}
            >
              {alternateLabel}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
