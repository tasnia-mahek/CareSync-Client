"use client";

import { useState } from "react";
import { ArrowUp, HeartPulse, ShieldAlert, Sparkles } from "lucide-react";

const suggestedQuestions = [
  "How can I find a specialist?",
  "What should I prepare for a consultation?",
];

export function AssistantPreview() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  function submitQuestion(event) {
    event.preventDefault();
    const text = question.trim();

    if (!text) return;

    setMessages((current) => [
      ...current,
      {
        id: `${Date.now()}-user`,
        role: "user",
        text,
      },
      {
        id: `${Date.now()}-notice`,
        role: "assistant",
        text: "The AI service is not connected in this preview, so I can’t assess symptoms or provide guidance. Please speak with a licensed healthcare professional for personal advice.",
      },
    ]);
    setQuestion("");
  }

  return (
    <section className="mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-line bg-white shadow-[0_16px_48px_rgba(42,20,48,0.10)]">
      <div className="flex items-center gap-3 bg-[linear-gradient(135deg,#3b1842,#6b2d6b)] px-5 py-4 text-white sm:px-6">
        <span className="flex size-10 items-center justify-center rounded-full bg-white/15">
          <HeartPulse aria-hidden="true" size={21} />
        </span>
        <div>
          <h2 className="font-bold">CareSync Assistant</h2>
          <p className="text-xs text-white/75">Preview interface · not connected</p>
        </div>
        <Sparkles aria-hidden="true" className="ml-auto text-gold" size={19} />
      </div>

      <div aria-live="polite" className="min-h-64 space-y-4 bg-[#fdfafd] p-5 sm:p-6">
        <div className="flex max-w-[90%] items-start gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lilac text-plum">
            <HeartPulse aria-hidden="true" size={17} />
          </span>
          <p className="rounded-2xl rounded-tl-sm bg-lilac px-4 py-3 text-sm leading-6 text-ink">
            I can help you explore CareSync&apos;s departments and specialist
            directory. This preview can&apos;t assess symptoms or offer medical
            advice.
          </p>
        </div>
        {messages.map((message) => (
          <div
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            key={message.id}
          >
            <p
              className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                message.role === "user"
                  ? "rounded-br-sm bg-plum text-white"
                  : "rounded-tl-sm bg-lilac text-ink"
              }`}
            >
              {message.text}
            </p>
          </div>
        ))}
        {!messages.length && (
          <div className="flex flex-wrap gap-2 pl-11">
            {suggestedQuestions.map((suggestion) => (
              <button
                className="rounded-full border border-[#e9d8e8] bg-white px-3 py-2 text-left text-xs font-semibold text-plum hover:bg-lilac"
                key={suggestion}
                onClick={() => setQuestion(suggestion)}
                type="button"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>

      <form className="border-t border-line p-4 sm:p-5" onSubmit={submitQuestion}>
        <label className="sr-only" htmlFor="assistant-question">
          Ask CareSync Assistant
        </label>
        <div className="flex items-end gap-2 rounded-xl border border-line bg-white p-2 focus-within:border-plum">
          <textarea
            className="max-h-28 min-h-11 flex-1 resize-y border-0 bg-transparent px-2 py-2 text-sm text-ink outline-none placeholder:text-muted"
            id="assistant-question"
            maxLength={1000}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask about using the CareSync directory…"
            rows={1}
            value={question}
          />
          <button
            aria-label="Send message"
            className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-plum text-white transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!question.trim()}
            type="submit"
          >
            <ArrowUp aria-hidden="true" size={19} />
          </button>
        </div>
        <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-muted">
          <ShieldAlert
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-plum"
            size={15}
          />
          Not for emergencies or medical decisions. AI recommendations do not
          replace professional medical advice.
        </p>
      </form>
    </section>
  );
}
