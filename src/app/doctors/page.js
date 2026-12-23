import { Suspense } from "react";
import { DoctorCatalog } from "@/components/doctors/DoctorCatalog";
import { PageIntro } from "@/components/shared/PageIntro";

export const metadata = {
  title: "Find Specialists",
  description:
    "Explore sample CareSync specialist profiles by department, city, and consultation fee.",
};

export default function DoctorsPage() {
  return (
    <>
      <PageIntro
        description="Explore clinicians by specialty, city, and consultation fee to find a care option that fits your needs."
        eyebrow="Find your specialist"
        title="Care starts with the right specialist"
      />
      <Suspense
        fallback={
          <div
            aria-label="Loading specialist filters"
            className="site-container min-h-96 animate-pulse py-8"
          >
            <div className="h-24 rounded-xl bg-lilac-soft" />
          </div>
        }
      >
        <DoctorCatalog />
      </Suspense>
    </>
  );
}
