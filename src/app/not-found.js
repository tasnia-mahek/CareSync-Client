import Link from "next/link";
import { ArrowLeft, HeartPulse } from "lucide-react";

export default function NotFound() {
  return (
    <section className="site-container flex min-h-[65vh] flex-col items-center justify-center py-16 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-lilac text-plum">
        <HeartPulse aria-hidden="true" size={30} />
      </span>
      <p className="eyebrow mt-6">404 · Page not found</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.06em] text-ink sm:text-4xl">
        This page isn’t in your care plan.
      </h1>
      <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
        The address may have changed, or the page may no longer be available.
        Head back to CareSync to continue exploring.
      </p>
      <Link className="button-primary mt-6" href="/">
        <ArrowLeft aria-hidden="true" size={16} />
        Return home
      </Link>
    </section>
  );
}
