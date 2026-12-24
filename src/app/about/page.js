import {
  BookOpenCheck,
  ClipboardCheck,
  HeartHandshake,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { PageIntro } from "@/components/shared/PageIntro";
import { VerifiedCenters } from "@/components/shared/VerifiedCenters";

const principles = [
  {
    title: "Clear choices",
    description:
      "Make it easier to compare specialties, clinician experience, location, and consultation fees.",
    icon: ClipboardCheck,
  },
  {
    title: "Respect for people",
    description:
      "Design care discovery around accessible information and thoughtful support at every step.",
    icon: HeartHandshake,
  },
  {
    title: "Trust through transparency",
    description:
      "Present credentials and service details clearly so people know what they are choosing.",
    icon: ShieldCheck,
  },
  {
    title: "Care with professionals",
    description:
      "Keep personal medical decisions between patients and qualified healthcare professionals.",
    icon: UsersRound,
  },
];

export const metadata = {
  title: "About CareSync",
  description:
    "Learn about CareSync's vision for making specialist care easier to explore.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        description="CareSync is a platform concept built around a simple idea: finding and planning specialist care should feel clear, convenient, and human."
        eyebrow="About CareSync"
        title="Better access begins with a clearer path"
      />
      <section className="site-container section-space">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-xl bg-[linear-gradient(135deg,#2a1430,#6b2d6b)] p-7 text-white sm:p-9">
            <p className="eyebrow !text-gold">Our vision</p>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.045em] sm:text-3xl">
              Make specialist care easier to discover.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#f1e1ef]">
              CareSync brings specialist discovery, appointment planning, and
              trusted health information into one approachable experience.
              Patients can explore care options, while clinicians can focus on
              the people they support.
            </p>
          </article>
          <article className="rounded-xl border border-line bg-lilac-soft p-7 sm:p-9">
            <p className="eyebrow">Our mission</p>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.045em] text-ink">
              Put useful information within reach.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              We aim to make the details that matter—specialty, experience,
              location, availability, and cost—easier to understand before a
              person plans a consultation.
            </p>
          </article>
        </div>
      </section>
      <section className="bg-white">
        <div className="site-container pb-14 sm:pb-16">
          <div className="mb-6 max-w-2xl">
            <p className="eyebrow mb-2">What guides us</p>
            <h2 className="section-heading">Principles behind the platform</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(({ title, description, icon: Icon }) => (
              <article
                className="rounded-xl border border-line p-5"
                key={title}
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-lilac text-plum">
                  <Icon aria-hidden="true" size={21} />
                </span>
                <h3 className="mt-4 font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="site-container pb-14">
        <div className="mb-6 max-w-2xl">
          <p className="eyebrow mb-2">Clinical advisory team</p>
          <h2 className="section-heading">Standards before claims</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            CareSync does not currently claim named clinical advisers. The
            advisory framework is designed around licensed specialist review,
            patient safety, and responsible digital health practice.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "Clinical quality",
              description:
                "Doctor applications require a department, registration number, and license document before administrator review.",
              icon: ClipboardCheck,
            },
            {
              title: "Patient safety",
              description:
                "The assistant and public pages direct urgent concerns to emergency services and do not present AI as a diagnosis.",
              icon: HeartHandshake,
            },
            {
              title: "Evidence and standards",
              description:
                "Public clinician listings are limited to profiles approved and verified in the platform.",
              icon: BookOpenCheck,
            },
          ].map(({ title, description, icon: Icon }) => (
            <article
              className="rounded-xl border border-line bg-white p-5"
              key={title}
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-lilac text-plum">
                <Icon aria-hidden="true" size={21} />
              </span>
              <h3 className="mt-4 font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>
      <VerifiedCenters />
    </>
  );
}
