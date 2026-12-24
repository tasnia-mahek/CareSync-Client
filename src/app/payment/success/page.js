import { Suspense } from "react";
import { PaymentResult } from "@/components/payments/PaymentResult";

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<p className="site-container py-16">Checking payment...</p>}>
      <PaymentResult outcome="success" />
    </Suspense>
  );
}
