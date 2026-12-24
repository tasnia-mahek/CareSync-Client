"use client";

import { useState } from "react";
import { toast } from "sonner";
import { requestPublicApi } from "@/lib/server-api";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketReference, setTicketReference] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    try {
      const result = await requestPublicApi("/contact/tickets", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      setTicketReference(result.ticketReference);
      form.reset();
      toast.success(`Support request saved · ${result.ticketReference}`);
    } catch (error) {
      toast.error(error.message || "Unable to submit your support request.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <label className="block text-sm font-semibold text-ink">
        Name
        <input
          autoComplete="name"
          className="field-control mt-2"
          maxLength={100}
          name="name"
          placeholder="Your name"
          required
        />
      </label>
      <label className="block text-sm font-semibold text-ink">
        Email
        <input
          autoComplete="email"
          className="field-control mt-2"
          maxLength={254}
          name="email"
          placeholder="you@example.com"
          required
          type="email"
        />
      </label>
      <label className="block text-sm font-semibold text-ink">
        Subject
        <input
          className="field-control mt-2"
          maxLength={120}
          name="subject"
          placeholder="How can we help?"
          required
        />
      </label>
      <label className="block text-sm font-semibold text-ink">
        Message
        <textarea
          className="field-control mt-2 min-h-32 resize-y"
          maxLength={2000}
          name="message"
          placeholder="Share a few details..."
          required
          rows={5}
        />
      </label>
      <button
        className="button-primary w-full disabled:opacity-60 sm:w-auto"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Submitting..." : "Submit support request"}
      </button>
      {ticketReference && (
        <p className="rounded-lg bg-lilac-soft p-3 text-sm text-ink" role="status">
          Your request is saved. Reference: <strong>{ticketReference}</strong>
        </p>
      )}
      <p className="text-xs leading-5 text-muted">
        Do not include urgent symptoms or sensitive medical details. Support
        requests are stored for follow-up; no email response is configured.
      </p>
    </form>
  );
}
