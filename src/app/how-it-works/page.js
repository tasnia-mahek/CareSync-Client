import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Stethoscope,
  Video,
} from "lucide-react";
import { PageIntro } from "@/components/shared/PageIntro";

const steps = [
  {
    title: "Find a doctor",
    description:
      "Browse sample specialist profiles by department or city and compare experience, ratings, and consultation fees.",
    icon: Stethoscope,
  },
  {
    title: "Pick a time",
    description:
      "Review the example availability shown on a profile and choose online or in-person care that suits your day.",
    icon: CalendarDays,
  },
  {
    title: "Review your visit",
    description:
      "Check the appointment details and consultation fee before continuing. Booking and payment are not connected in this preview.",
    icon: ClipboardList,
  },
  {
    title: "Meet your specialist",
    description:
      "Attend your consultation with a licensed clinician who can provide advice based on your individual needs.",
    icon: Video,
  },
];

export const metadata = {
  title: "How It Works",
  description:
    "Learn how the CareSync specialist discovery and appointment journey is designed.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro
        description="A clear path from exploring care to meeting with a specialist."
        eyebrow="Your care journey"
        title="Four steps to a more considered visit"
      />
      <section className="site-container section-space">
        <div className="grid gap-5 md:grid-cols-2">
          {steps.map(({ title, description, icon: Icon }, index) => (
            <article
              className="relative rounded-xl border border-line bg-white p-6 sm:p-8"
              key={title}
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl bg-lilac text-plum">
                  <Icon aria-hidden="true" size={22} />
                </span>
                <span className="text-4xl font-extrabold tracking-[-0.07em] text-[#ead8e8]">
                  0{index + 1}
                </span>
              </div>
              <h2 className="mt-6 text-xl font-bold tracking-[-0.04em] text-ink">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-[linear-gradient(160deg,#3b1842,#220f29)] text-white">
        <div className="site-container flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-12">
          <div className="max-w-2xl">
            <p className="eyebrow !text-gold">Start exploring</p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.045em] sm:text-3xl">
              Find a specialist who fits your needs
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#dccbdc]">
              This preview uses sample profiles and does not place or confirm
              appointments.
            </p>
          </div>
          <Link className="button-gold shrink-0" href="/doctors">
            Explore specialists <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </section>
      <section className="site-container py-10">
        <p className="flex items-start gap-3 rounded-xl bg-lilac-soft p-5 text-sm leading-6 text-muted">
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-plum"
            size={18}
          />
          CareSync is designed to help people explore care options. It does not
          provide emergency services or replace medical advice from a qualified
          professional.
        </p>
      </section>
    </>
  );
}
