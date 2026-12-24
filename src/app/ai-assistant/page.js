import { Bot, ShieldCheck, Sparkles } from "lucide-react";
import { AssistantPreview } from "@/components/home/AssistantPreview";
import { PageIntro } from "@/components/shared/PageIntro";

export const metadata = {
  title: "AI Health Assistant",
  description:
    "Get general health navigation and specialist department suggestions from the CareSync assistant.",
};

const capabilities = [
  {
    title: "Explore specialties",
    description:
      "Receive a general care-navigation suggestion and relevant CareSync department.",
    icon: Sparkles,
  },
  {
    title: "Find your way around",
    description:
      "See approved and verified specialists matched to a recommended department.",
    icon: Bot,
  },
  {
    title: "Know its limits",
    description:
      "The assistant does not diagnose or prescribe and directs emergencies to emergency services.",
    icon: ShieldCheck,
  },
];

export default function AiAssistantPage() {
  return (
    <>
      <PageIntro
        description="Share a brief, non-identifying health question for general specialist navigation. The assistant is not a diagnosis or medical service."
        eyebrow="CareSync AI"
        title="A thoughtful starting point for your care journey"
      />
      <section className="site-container section-space">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {capabilities.map(({ title, description, icon: Icon }) => (
              <article
                className="rounded-xl border border-line bg-white p-5"
                key={title}
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-lilac text-plum">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <h2 className="mt-4 font-bold text-ink">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <AssistantPreview />
        </div>
      </section>
    </>
  );
}
