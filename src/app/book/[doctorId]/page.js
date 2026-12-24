import { Suspense } from "react";
import { BookingForm } from "@/components/booking/BookingForm";
import { ProtectedPlaceholderLoading } from "@/components/shared/ProtectedPlaceholder";
import { requireCurrentUser } from "@/lib/current-user.mjs";

export const metadata = {
  title: "Book a consultation",
  description: "Choose an available appointment time with a verified doctor.",
};

async function BookingContent({ params }) {
  const { doctorId } = await params;
  await requireCurrentUser("patient", `/book/${doctorId}`);
  return <BookingForm doctorId={doctorId} />;
}

export default function BookingPage({ params }) {
  return (
    <Suspense fallback={<ProtectedPlaceholderLoading />}>
      <BookingContent params={params} />
    </Suspense>
  );
}
