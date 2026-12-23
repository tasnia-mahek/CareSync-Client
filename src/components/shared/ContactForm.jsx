"use client";

import { toast } from "sonner";

export function ContactForm() {
  function handleSubmit(event) {
    event.preventDefault();
    toast.info(
      "The contact service is not connected in this preview. Your message was not sent.",
    );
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
      <button className="button-primary w-full sm:w-auto" type="submit">
        Preview message
      </button>
      <p className="text-xs leading-5 text-muted">
        This demo form does not transmit or store your message.
      </p>
    </form>
  );
}
