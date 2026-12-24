"use client";

import { useEffect, useState } from "react";
import { Building2 } from "lucide-react";
import { toast } from "sonner";
import { requestPublicApi } from "@/lib/server-api";

export function VerifiedCenters() {
  const [state, setState] = useState({ status: "loading", clinics: [] });

  useEffect(() => {
    let active = true;
    requestPublicApi("/doctors/clinics")
      .then((result) => {
        if (active) setState({ status: "ready", clinics: result.clinics });
      })
      .catch((error) => {
        if (!active) return;
        setState({ status: "error", clinics: [] });
        toast.error(error.message || "Unable to load listed clinic locations.");
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="site-container pb-14 sm:pb-16">
      <p className="eyebrow mb-2">Partner centers</p>
      <h2 className="section-heading">Care locations in our verified directory</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Locations below are listed by approved clinicians. A directory listing
        does not imply a separate partnership agreement.
      </p>
      {state.status === "loading" ? (
        <p className="mt-5 rounded-xl border border-dashed border-line bg-white p-6 text-sm text-muted">
          Loading verified clinic locations...
        </p>
      ) : state.status === "error" ? (
        <p className="mt-5 rounded-xl border border-dashed border-line bg-white p-6 text-sm text-muted">
          Clinic locations are temporarily unavailable.
        </p>
      ) : state.clinics.length ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {state.clinics.map((clinic) => (
            <article
              className="flex items-start gap-3 rounded-xl border border-line bg-white p-5"
              key={`${clinic.name}-${clinic.location}`}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lilac text-plum">
                <Building2 aria-hidden="true" size={19} />
              </span>
              <div>
                <h3 className="font-bold text-ink">{clinic.name}</h3>
                <p className="mt-1 text-sm text-muted">{clinic.location}</p>
                <p className="mt-2 text-xs text-muted">
                  {clinic.doctorCount} verified{" "}
                  {clinic.doctorCount === 1 ? "specialist" : "specialists"}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-5 rounded-xl border border-dashed border-line bg-white p-6 text-sm text-muted">
          No clinic locations have been added to verified profiles yet.
        </p>
      )}
    </section>
  );
}
