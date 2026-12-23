import Link from "next/link";
import {
  ArrowUpRight,
  Baby,
  Bone,
  Brain,
  HeartPulse,
  ScanFace,
  Stethoscope,
} from "lucide-react";
import { doctors } from "@/data/doctors";
import { departments } from "@/data/departments";
import { PageIntro } from "@/components/shared/PageIntro";

const departmentIcons = {
  Cardiology: HeartPulse,
  Neurology: Brain,
  Pediatrics: Baby,
  Dermatology: ScanFace,
  Orthopedics: Bone,
  "General Medicine": Stethoscope,
};

export const metadata = {
  title: "Clinics & Departments",
  description:
    "Browse CareSync's sample specialist departments and find care by specialty.",
};

export default function DepartmentsPage() {
  return (
    <>
      <PageIntro
        description="Browse a range of medical specialties and explore the clinicians listed in our sample directory."
        eyebrow="Clinics & departments"
        title="Explore care by specialty"
      />
      <section className="site-container section-space">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => {
            const Icon = departmentIcons[department.name];
            const specialistCount = doctors.filter(
              (doctor) => doctor.specialty === department.name,
            ).length;

            return (
              <Link
                className="group flex min-h-56 flex-col justify-between rounded-xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-plum/30 hover:shadow-[0_14px_38px_rgba(42,20,48,0.10)]"
                href={`/departments/${department.slug}`}
                key={department.slug}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`flex size-12 items-center justify-center rounded-xl ${department.color} ${department.foreground}`}
                  >
                    <Icon aria-hidden="true" size={23} />
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-plum"
                    size={20}
                  />
                </div>
                <div>
                  <h2 className="text-xl font-bold tracking-[-0.04em] text-ink">
                    {department.name}
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    {department.description}
                  </p>
                  <p className="mt-4 text-xs font-semibold text-plum">
                    {specialistCount} sample specialist
                    {specialistCount === 1 ? "" : "s"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
