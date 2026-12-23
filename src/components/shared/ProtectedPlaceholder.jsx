import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { requireCurrentUser } from "@/lib/current-user.mjs";

export function ProtectedPlaceholderLoading() {
  return (
    <section className="site-container py-12 sm:py-16">
      <div className="mx-auto max-w-3xl animate-pulse rounded-2xl border border-line bg-white p-9">
        <div className="h-8 w-64 rounded bg-lilac" />
      </div>
    </section>
  );
}

export async function ProtectedPlaceholder({
  title,
  description,
  requiredRole,
  profile = false,
}) {
  const user = await requireCurrentUser(requiredRole);

  return (
    <section className="site-container py-12 sm:py-16">
      <div className="mx-auto max-w-3xl rounded-2xl border border-line bg-white p-6 shadow-[0_16px_48px_rgba(42,20,48,0.08)] sm:p-9">
        <span className="flex size-12 items-center justify-center rounded-xl bg-lilac text-plum">
          <ShieldCheck aria-hidden="true" size={23} />
        </span>
        <p className="eyebrow mt-6">Private CareSync area</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.05em] text-ink">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          {description}
        </p>

        {profile ? (
          <dl className="mt-7 grid gap-4 rounded-xl bg-lilac-soft p-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                Name
              </dt>
              <dd className="mt-1 break-words text-sm font-bold text-ink">
                {user.name}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                Email
              </dt>
              <dd className="mt-1 break-words text-sm font-bold text-ink">
                {user.email}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                Account role
              </dt>
              <dd className="mt-1 text-sm font-bold capitalize text-ink">
                {user.role}
              </dd>
            </div>
          </dl>
        ) : (
          <div className="mt-7 rounded-xl bg-lilac-soft p-5">
            <p className="text-sm font-bold text-ink">Welcome, {user.name}.</p>
            <p className="mt-1 text-sm leading-6 text-muted">
              This protected {user.role} page is a placeholder. Dashboard and
              care workflows will be added in a later step.
            </p>
          </div>
        )}

        <Link
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-plum hover:text-ink"
          href="/"
        >
          Return to CareSync <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </section>
  );
}
