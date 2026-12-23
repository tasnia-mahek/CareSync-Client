import { Bot, ShieldCheck, Sparkles } from "lucide-react";
import { AssistantPreview } from "@/components/home/AssistantPreview";
import { PageIntro } from "@/components/shared/PageIntro";

export const metadata = {
  title: "AI Health Assistant",
  description:
    "Preview the CareSync assistant interface and learn about its safety boundaries.",
};

const capabilities = [
  {
    title: "Explore specialties",
    description:
      "Learn what the departments in the CareSync directory cover.",
    icon: Sparkles,
  },
  {
    title: "Find your way around",
    description:
      "Get help navigating specialist profiles and the sample booking flow.",
    icon: Bot,
  },
  {
    title: "Know its limits",
    description:
      "The assistant does not diagnose, assess symptoms, or replace a clinician.",
    icon: ShieldCheck,
  },
];

export default function AiAssistantPage() {
  return (
    <>
      <PageIntro
        description="A friendly interface concept for exploring CareSync. The AI service is not connected, and this preview does not provide health guidance."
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
