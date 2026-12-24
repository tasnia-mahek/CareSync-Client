import { Suspense } from "react";
import { PaymentResult } from "@/components/payments/PaymentResult";

export default function PaymentCancelPage() {
  return (
    <Suspense fallback={<p className="site-container py-16">Loading payment status...</p>}>
      <PaymentResult outcome="cancel" />
    </Suspense>
  );
}
