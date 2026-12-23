import { Suspense } from "react";
import {
  ProtectedPlaceholder,
  ProtectedPlaceholderLoading,
} from "@/components/shared/ProtectedPlaceholder";

export const metadata = {
  title: "Admin dashboard",
};

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<ProtectedPlaceholderLoading />}>
      <ProtectedPlaceholder
        description="This restricted CareSync workspace is reserved for platform administration."
        requiredRole="admin"
        title="Admin dashboard"
      />
    </Suspense>
  );
}
