import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";
import { departments } from "@/data/departments";
import { DepartmentSpecialists } from "@/components/doctors/DepartmentDirectory";

export function generateStaticParams() {
  return departments.map((department) => ({ slug: department.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const department = departments.find((item) => item.slug === slug);

  return {
    title: department ? department.name : "Department",
  };
}

export default async function DepartmentDetailPage({ params }) {
  const { slug } = await params;
  const department = departments.find((item) => item.slug === slug);

  if (!department) notFound();

  return (
    <>
      <section className="bg-lilac-soft">
        <div className="site-container py-10 sm:py-14">
          <Link
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-plum hover:text-ink"
            href="/departments"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            All departments
          </Link>
          <div className="max-w-3xl">
            <p className="eyebrow mb-2">Care by specialty</p>
            <h1 className="text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight tracking-[-0.06em] text-ink">
              {department.name}
            </h1>
            <p className="mt-4 text-base leading-7 text-muted">
              Explore specialist profiles in {department.name.toLowerCase()}.
              Review verified profiles and currently available consultation
              options.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-muted">
              <ShieldCheck aria-hidden="true" className="text-plum" size={15} />
              Verified directory · {department.description}
            </span>
          </div>
        </div>
      </section>

      <section className="site-container section-space">
        <div className="mb-5 mt-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow mb-2">Available in the directory</p>
            <h2 className="section-heading">
              Specialists in {department.name}
            </h2>
          </div>
          <Link
            className="inline-flex items-center gap-2 text-sm font-bold text-plum hover:text-ink"
            href="/doctors"
          >
            Browse all specialists <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <DepartmentSpecialists department={department.name} />
      </section>
    </>
  );
}
