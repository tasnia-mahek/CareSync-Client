import { Suspense } from "react";
import { AdminDashboard } from "@/components/dashboards/AdminDashboard";
import { ProtectedPlaceholderLoading } from "@/components/shared/ProtectedPlaceholder";
import { requireCurrentUser } from "@/lib/current-user.mjs";

export const metadata = {
  title: "Admin dashboard",
  description: "Manage CareSync users, doctors, and platform activity.",
};

async function AdminDashboardContent() {
  await requireCurrentUser("admin");
  return <AdminDashboard />;
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<ProtectedPlaceholderLoading />}>
      <AdminDashboardContent />
    </Suspense>
  );
}
