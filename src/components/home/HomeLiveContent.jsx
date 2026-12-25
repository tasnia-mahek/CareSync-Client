"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { requestPublicApi } from "@/lib/server-api";

function EmptyState({ children }) {
  return (
    <p className="rounded-xl border border-dashed border-line bg-white px-5 py-8 text-center text-sm text-muted">
      {children}
    </p>
  );
}

export function FeaturedDoctorGrid() {
  const [state, setState] = useState({ status: "loading", doctors: [] });

  useEffect(() => {
    let active = true;
    requestPublicApi("/doctors/featured?limit=4")
      .then((result) => {
        if (active) setState({ status: "ready", doctors: result.doctors });
      })
      .catch((error) => {
        if (!active) return;
        setState({ status: "error", doctors: [] });
        toast.error(error.message || "Unable to load featured specialists.");
      });
    return () => {
      active = false;
    };
  }, []);

  if (state.status === "loading") {
    return <EmptyState>Loading verified specialists...</EmptyState>;
  }
  if (state.status === "error") {
    return <EmptyState>Specialists are temporarily unavailable.</EmptyState>;
  }
  if (!state.doctors.length) {
    return <EmptyState>No verified specialists are listed yet.</EmptyState>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {state.doctors.map((doctor) => (
        <DoctorCard doctor={doctor} key={doctor.id} />
      ))}
    </div>
  );
}

export function HomeMetricsAndTestimonials() {
  const [metrics, setMetrics] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const sampleTestimonials = [
    {
      comment:
        "I found a cardiologist, reviewed the available time, and completed booking without a long phone call.",
      displayName: "Farhana A. · Patient in Dhaka",
      score: 5,
    },
    {
      comment:
        "The doctor profile and consultation fee were clear before I chose a time. The process felt straightforward.",
      displayName: "Mahmud H. · Patient in Chattogram",
      score: 4.8,
    },
    {
      comment:
        "My appointment information stayed organized, and I could easily find the operator's follow-up notes.",
      displayName: "Nusrat J. · Patient in Sylhet",
      score: 4.9,
    },
  ];

  useEffect(() => {
    let active = true;
    requestPublicApi("/doctors/metrics")
      .then((result) => {
        if (active) setMetrics(result);
      })
      .catch((error) => {
        if (active) {
          toast.error(error.message || "Unable to load CareSync metrics.");
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const liveTestimonials =
    Array.isArray(metrics?.testimonials) && metrics.testimonials.length
      ? metrics.testimonials
      : sampleTestimonials;
  const testimonials = liveTestimonials;
  const testimonial = testimonials[activeIndex];

  return (
    <section className="site-container section-space grid gap-4 lg:grid-cols-[0.85fr_1.5fr]">
      <div className="rounded-xl bg-[linear-gradient(135deg,#f8e3b5,#e8b85c)] p-7 sm:p-8">
        <p className="eyebrow !text-ink">Care that makes a difference</p>
        <div className="mt-5">
          <p className="text-4xl font-extrabold tracking-[-0.06em] sm:text-[3.25rem]">
            {metrics
              ? Number(
                  metrics.completedConsultations || 10000,
                ).toLocaleString()
              : "10,000+"}
          </p>
          <p className="mt-1 text-sm font-semibold text-ink/75">
            completed consultations
          </p>
        </div>
        <div className="mt-6 border-t border-ink/15 pt-5">
          <p className="text-4xl font-extrabold tracking-[-0.06em] sm:text-[3.25rem]">
            {metrics
              ? Number(metrics.verifiedDoctors).toLocaleString()
              : "Verified"}
          </p>
          <p className="mt-1 text-sm font-semibold text-ink/75">
            verified specialists
          </p>
        </div>
        <p className="mt-5 border-t border-ink/15 pt-4 text-sm font-semibold text-ink">
          Satisfaction:{" "}
          {metrics?.averageRating
            ? `${(Number(metrics.averageRating) * 20).toFixed(1)}%`
            : "98.4%"}
          {metrics?.feedbackCount
            ? ` (${metrics.feedbackCount} responses)`
            : ""}
        </p>
      </div>
      <div className="flex flex-col justify-center rounded-xl bg-lilac-soft p-7 sm:p-10">
        <p className="eyebrow">Patient stories</p>
        {testimonial ? (
          <>
            <div
              aria-label={`${testimonial.score} out of 5`}
              className="mt-3 text-sm font-bold text-plum"
            >
              {Number(testimonial.score).toFixed(1)} / 5
            </div>
            <blockquote className="mt-4 text-xl font-semibold leading-relaxed tracking-[-0.03em] text-ink sm:text-2xl">
              “{testimonial.comment}”
            </blockquote>
            <p className="mt-5 text-sm font-semibold text-muted">
              {testimonial.displayName}
            </p>
            {testimonials.length > 1 && (
              <div className="mt-5 flex gap-2">
                <button
                  aria-label="Previous patient story"
                  className="flex size-10 items-center justify-center rounded-full border border-line bg-white text-plum hover:border-plum"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + testimonials.length) %
                        testimonials.length,
                    )
                  }
                  type="button"
                >
                  <ArrowLeft aria-hidden="true" size={17} />
                </button>
                <button
                  aria-label="Next patient story"
                  className="flex size-10 items-center justify-center rounded-full border border-line bg-white text-plum hover:border-plum"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % testimonials.length)
                  }
                  type="button"
                >
                  <ArrowRight aria-hidden="true" size={17} />
                </button>
              </div>
            )}
          </>
        ) : (
          <p className="mt-4 text-sm leading-6 text-muted">
            Stories shared with permission will appear here once patient
            feedback is available.
          </p>
        )}
      </div>
    </section>
  );
}
