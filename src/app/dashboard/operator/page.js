import { Suspense } from "react";
import {
  ProtectedPlaceholder,
  ProtectedPlaceholderLoading,
} from "@/components/shared/ProtectedPlaceholder";

export const metadata = {
  title: "Operator dashboard",
};

export default function OperatorDashboardPage() {
  return (
    <Suspense fallback={<ProtectedPlaceholderLoading />}>
      <ProtectedPlaceholder
        description="Your clinic and specialist workspace is reserved for future care coordination features."
        requiredRole="operator"
        title="Operator dashboard"
      />
    </Suspense>
  );
}
