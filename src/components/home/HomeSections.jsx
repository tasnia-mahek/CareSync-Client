import Link from "next/link";
import {
  ArrowRight,
  Baby,
  Bone,
  Brain,
  CalendarDays,
  CreditCard,
  HeartPulse,
  ScanFace,
  Stethoscope,
  Video,
} from "lucide-react";
import { departments } from "@/data/departments";
import {
  FeaturedDoctorGrid,
  HomeMetricsAndTestimonials,
} from "@/components/home/HomeLiveContent";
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

const departmentIcons = {
  Cardiology: HeartPulse,
  Neurology: Brain,
  Pediatrics: Baby,
  Dermatology: ScanFace,
  Orthopedics: Bone,
  "General Medicine": Stethoscope,
};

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
          {departments.map((department) => {
            const Icon = departmentIcons[department.name];

            return (
              <Link
                className="flex h-full min-h-[160px] flex-col items-start gap-4 rounded-xl border border-[#ead9e8] bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#6b2d6b] hover:shadow-[0_8px_24px_rgba(42,20,48,0.12)]"
                href={`/departments/${department.slug}`}
                key={department.slug}
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-[#f7eff6] text-[#6b2d6b]">
                  <Icon aria-hidden="true" size={20} strokeWidth={2} />
                </span>
                <span>
                  <span className="block text-base font-bold text-[#2a1430]">
                    {department.name}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-[#526477]">
                    {department.description}
                  </span>
                </span>
              </Link>
            );
          })}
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
        <FeaturedDoctorGrid />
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

      <HomeMetricsAndTestimonials />
    </>
  );
}
