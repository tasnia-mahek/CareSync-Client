"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { requestServerApi } from "@/lib/server-api";

const messages = {
  fail: {
    title: "Payment was not completed",
    description:
      "The gateway did not confirm this payment. You can retry from your patient dashboard.",
  },
  cancel: {
    title: "Payment cancelled",
    description:
      "No payment was confirmed. Your unpaid appointment remains available in the patient dashboard.",
  },
};

export function PaymentResult({ outcome }) {
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference");
  const [result, setResult] = useState(null);
  const verification =
    outcome !== "success"
      ? "not-applicable"
      : !reference
        ? "unavailable"
        : result?.reference === reference
          ? result.status
          : "checking";

  useEffect(() => {
    if (outcome !== "success" || !reference) return;

    let active = true;
    requestServerApi(
      `/patient/appointments/reference/${encodeURIComponent(reference)}`,
    )
      .then((appointment) => {
        if (!active) return;
        setResult({
          reference,
          status:
            appointment.paymentStatus === "paid" ? "verified" : "unconfirmed",
        });
      })
      .catch((error) => {
        if (!active) return;
        setResult({ reference, status: "unavailable" });
        toast.error(error.message || "Unable to verify this payment.");
      });

    return () => {
      active = false;
    };
  }, [outcome, reference]);

  const content =
    outcome === "success"
      ? verification === "verified"
        ? {
            title: "Payment confirmed",
            description:
              "SSLCommerz verified the payment. Your appointment is confirmed.",
          }
        : verification === "checking"
          ? {
              title: "Verifying your payment",
              description:
                "We are checking the transaction with CareSync before confirming your appointment.",
            }
          : verification === "unconfirmed"
            ? {
                title: "Payment not confirmed yet",
                description:
                  "The payment has not been verified by CareSync. Check your patient dashboard before trying again.",
              }
            : {
                title: "Payment status unavailable",
                description:
                  "We could not verify the transaction from this browser. Check your patient dashboard or contact support.",
              }
      : messages[outcome];

  return (
    <section className="site-container py-16 sm:py-24">
      <article className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-7 text-center shadow-[0_16px_50px_rgba(42,20,48,0.08)] sm:p-10">
        <p className="eyebrow">SSLCommerz Sandbox</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.05em] text-ink">
          {content.title}
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">{content.description}</p>
        {reference && (
          <p className="mt-5 rounded-xl bg-lilac/30 px-4 py-3 text-sm text-ink">
            Booking reference: <strong>{reference}</strong>
          </p>
        )}
        <Link className="button-primary mt-7 inline-flex" href="/dashboard/patient">
          Go to patient dashboard
        </Link>
      </article>
    </section>
  );
}
