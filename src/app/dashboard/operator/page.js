import { Suspense } from "react";
import { OperatorDashboard } from "@/components/dashboards/OperatorDashboard";
import { ProtectedPlaceholderLoading } from "@/components/shared/ProtectedPlaceholder";
import { requireCurrentUser } from "@/lib/current-user.mjs";

export const metadata = {
  title: "Operator dashboard",
  description: "Manage your doctor profile, schedule, patient queue, and earnings.",
};

async function OperatorDashboardContent() {
  await requireCurrentUser("operator");
  return <OperatorDashboard />;
}

export default function OperatorDashboardPage() {
  return (
    <Suspense fallback={<ProtectedPlaceholderLoading />}>
      <OperatorDashboardContent />
    </Suspense>
  );
}
