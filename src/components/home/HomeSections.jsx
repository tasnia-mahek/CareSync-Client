import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CreditCard,
  Stethoscope,
  Video,
} from "lucide-react";
import { doctors } from "@/data/doctors";
import { departments } from "@/data/departments";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { SectionHeading } from "@/components/shared/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Find a doctor",
    description: "Search by specialty or city.",
    icon: Stethoscope,
  },
  {
    number: "02",
    title: "Pick a slot",
    description: "Choose online or in person.",
    icon: CalendarDays,
  },
  {
    number: "03",
    title: "Confirm your visit",
    description: "Review your appointment details.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "Meet your doctor",
    description: "Get care online or at the clinic.",
    icon: Video,
  },
];

export function HomeSections() {
  return (
    <>
      <section className="site-container section-space">
        <SectionHeading
          description="Choose a specialty and explore care from verified clinicians."
          eyebrow="Care by specialty"
          title="What do you need help with?"
          action={
            <Link
              className="inline-flex items-center gap-2 text-sm font-bold text-plum hover:text-ink"
              href="/departments"
            >
              All departments <ArrowRight aria-hidden="true" size={16} />
            </Link>
          }
        />
        <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {departments.map((department) => (
            <Link
              className={`flex min-h-[140px] flex-col justify-between gap-4 rounded-xl p-5 transition-transform hover:-translate-y-1 ${department.color} ${department.foreground}`}
              href={`/departments/${department.slug}`}
              key={department.slug}
            >
              <span className="text-base font-bold">{department.name}</span>
              <span className="text-xs leading-5 opacity-85">
                {department.description}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="site-container pb-14 sm:pb-16">
        <SectionHeading
          description="Meet experienced clinicians ready to help you plan your next visit."
          eyebrow="Trusted care, close to you"
          title="Top-rated specialists"
          action={
            <Link
              className="inline-flex items-center gap-2 text-sm font-bold text-plum hover:text-ink"
              href="/doctors"
            >
              View all specialists <ArrowRight aria-hidden="true" size={16} />
            </Link>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.slice(0, 4).map((doctor) => (
            <DoctorCard doctor={doctor} key={doctor.id} />
          ))}
        </div>
      </section>

      <section className="bg-[linear-gradient(160deg,#3b1842,#220f29)] text-white">
        <div className="site-container section-space">
          <p className="eyebrow !text-gold">Simple, thoughtful care</p>
          <h2 className="section-heading mt-2 !text-white">
            How CareSync works
          </h2>
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ number, title, description, icon: Icon }) => (
              <div className="border-t-[3px] border-gold pt-4" key={number}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold tracking-[0.15em] text-[#dccbdc]">
                    STEP {number}
                  </span>
                  <Icon aria-hidden="true" className="text-gold" size={21} />
                </div>
                <h3 className="mt-3 text-lg font-bold tracking-[-0.035em]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#dccbdc]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-container section-space grid gap-4 lg:grid-cols-[0.85fr_1.5fr]">
        <div className="rounded-xl bg-[linear-gradient(135deg,#f8e3b5,#e8b85c)] p-7 sm:p-8">
          <p className="eyebrow !text-ink">Care that makes a difference</p>
          <div className="mt-5">
            <p className="text-4xl font-extrabold tracking-[-0.06em] sm:text-[3.25rem]">
              10,000+
            </p>
            <p className="mt-1 text-sm font-semibold text-ink/75">
              consultations supported
            </p>
          </div>
          <div className="mt-6 border-t border-ink/15 pt-5">
            <p className="text-4xl font-extrabold tracking-[-0.06em] sm:text-[3.25rem]">
              98.4%
            </p>
            <p className="mt-1 text-sm font-semibold text-ink/75">
              patient satisfaction
            </p>
          </div>
        </div>
        <figure className="flex flex-col justify-center rounded-xl bg-lilac-soft p-7 sm:p-10">
          <div aria-label="5 out of 5 stars" className="flex gap-1 text-gold">
            {Array.from({ length: 5 }, (_, index) => (
              <span aria-hidden="true" key={index}>
                ★
              </span>
            ))}
          </div>
          <blockquote className="mt-4 text-xl font-semibold leading-relaxed tracking-[-0.03em] text-ink sm:text-2xl">
            “I booked a cardiologist in a few minutes and got my prescription
            the same day.”
          </blockquote>
          <figcaption className="mt-5 text-sm font-semibold text-muted">
            Farhana A. <span className="font-normal">· patient in Dhaka · sample review</span>
          </figcaption>
        </figure>
      </section>
    </>
  );
}
