import { Suspense } from "react";
import { PatientDashboard } from "@/components/dashboards/PatientDashboard";
import { ProtectedPlaceholderLoading } from "@/components/shared/ProtectedPlaceholder";
import { requireCurrentUser } from "@/lib/current-user.mjs";

export const metadata = {
  title: "Patient dashboard",
  description: "View your appointments, payment history, and care documents.",
};

async function PatientDashboardContent() {
  await requireCurrentUser("patient");
  return <PatientDashboard />;
}

export default function PatientDashboardPage() {
  return (
    <Suspense fallback={<ProtectedPlaceholderLoading />}>
      <PatientDashboardContent />
    </Suspense>
  );
}
