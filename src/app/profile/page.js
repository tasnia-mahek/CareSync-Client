import { Suspense } from "react";
import {
  ProtectedPlaceholder,
  ProtectedPlaceholderLoading,
} from "@/components/shared/ProtectedPlaceholder";

export const metadata = {
  title: "Profile settings",
};

export default function ProfilePage() {
  return (
    <Suspense fallback={<ProtectedPlaceholderLoading />}>
      <ProtectedPlaceholder
        description="This private page displays your saved account details."
        profile
        title="Profile settings"
      />
    </Suspense>
  );
}
