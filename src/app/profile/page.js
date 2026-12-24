import { Suspense } from "react";
import { ProfileSettings } from "@/components/profile/ProfileSettings";
import { ProtectedPlaceholderLoading } from "@/components/shared/ProtectedPlaceholder";
import { requireCurrentUser } from "@/lib/current-user.mjs";

export const metadata = {
  title: "Profile settings",
  description: "Edit your CareSync profile, contact details, and avatar.",
};

async function ProfileContent() {
  const user = await requireCurrentUser();
  return <ProfileSettings currentUser={user} />;
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<ProtectedPlaceholderLoading />}>
      <ProfileContent />
    </Suspense>
  );
}
