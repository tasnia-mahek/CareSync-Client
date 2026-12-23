import { Suspense } from "react";
import {
  ProtectedPlaceholder,
  ProtectedPlaceholderLoading,
} from "@/components/shared/ProtectedPlaceholder";

export const metadata = {
  title: "Patient dashboard",
};

export default function PatientDashboardPage() {
  return (
    <Suspense fallback={<ProtectedPlaceholderLoading />}>
      <ProtectedPlaceholder
        description="Your personal CareSync area is ready for future care coordination features."
        requiredRole="patient"
        title="Patient dashboard"
      />
    </Suspense>
  );
}
