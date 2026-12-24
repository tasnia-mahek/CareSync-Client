import { DepartmentDirectory } from "@/components/doctors/DepartmentDirectory";
import { PageIntro } from "@/components/shared/PageIntro";

export const metadata = {
  title: "Clinics & Departments",
  description:
    "Browse CareSync's medical specialties and find verified clinicians.",
};

export default function DepartmentsPage() {
  return (
    <>
      <PageIntro
        description="Browse medical specialties and explore verified clinicians in the CareSync directory."
        eyebrow="Clinics & departments"
        title="Explore care by specialty"
      />
      <section className="site-container section-space">
        <DepartmentDirectory />
      </section>
    </>
  );
}
