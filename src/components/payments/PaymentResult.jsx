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
      "The payment could not be completed or the checkout session expired. You can retry from your patient dashboard.",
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
  const sessionId = searchParams.get("session_id");
  const [result, setResult] = useState(null);
  const verification =
    outcome !== "success"
      ? "not-applicable"
      : !sessionId
        ? "unavailable"
        : result?.sessionId === sessionId
          ? result.status
          : "checking";

  useEffect(() => {
    if (outcome !== "success" || !sessionId) return;

    let active = true;
    requestServerApi(
      "/payments/stripe/verify-session",
      {
        method: "POST",
        body: JSON.stringify({ sessionId }),
      },
    )
      .then((paymentResult) => {
        if (!active) return;
        setResult({
          sessionId,
          reference: paymentResult.reference,
          status: {
            paid: "verified",
            failed: "failed",
            expired: "expired",
            pending: "unconfirmed",
            unpaid: "unconfirmed",
          }[paymentResult.status] || "unconfirmed",
        });
      })
      .catch((error) => {
        if (!active) return;
        setResult({ sessionId, status: "unavailable" });
        toast.error(error.message || "Unable to verify this payment.");
      });

    return () => {
      active = false;
    };
  }, [outcome, sessionId]);

  const displayOutcome =
    verification === "failed" || verification === "expired" ? "fail" : outcome;
  const content =
    displayOutcome === "success"
      ? verification === "verified"
        ? {
            title: "Payment confirmed",
            description:
              "Stripe verified the payment. Your appointment is confirmed.",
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
      : messages[displayOutcome];

  return (
    <section className="site-container py-16 sm:py-24">
      <article className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-7 text-center shadow-[0_16px_50px_rgba(42,20,48,0.08)] sm:p-10">
        <p className="eyebrow">Stripe Checkout · BDT</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.05em] text-ink">
          {content.title}
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">{content.description}</p>
        {(result?.reference || reference) && (
          <p className="mt-5 rounded-xl bg-lilac/30 px-4 py-3 text-sm text-ink">
            Booking reference: <strong>{result?.reference || reference}</strong>
          </p>
        )}
        <Link className="button-primary mt-7 inline-flex" href="/dashboard/patient">
          Go to patient dashboard
        </Link>
      </article>
    </section>
  );
}
