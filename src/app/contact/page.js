import { Clock3, Mail, MapPin, ShieldAlert } from "lucide-react";
import { ContactForm } from "@/components/shared/ContactForm";
import { DemoNotice } from "@/components/shared/DemoNotice";
import { PageIntro } from "@/components/shared/PageIntro";

export const metadata = {
  title: "Contact CareSync",
  description:
    "Contact page preview for CareSync with a non-connected sample form.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        description="Questions about using CareSync? This page shows the support experience planned for the platform."
        eyebrow="Contact"
        title="We’re here to help you find your way"
      />
      <section className="site-container section-space">
        <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-xl border border-line bg-white p-5 sm:p-7">
            <h2 className="text-xl font-bold tracking-[-0.04em] text-ink">
              Send a message
            </h2>
            <p className="mt-2 mb-6 text-sm leading-6 text-muted">
              Complete the sample form to preview the contact flow.
            </p>
            <ContactForm />
          </div>
          <aside className="space-y-4">
            <DemoNotice>
              CareSync support is not connected yet. The details below are
              examples, not active contact channels.
            </DemoNotice>
            <div className="rounded-xl bg-lilac-soft p-5">
              <div className="flex items-start gap-3">
                <Mail aria-hidden="true" className="mt-0.5 text-plum" size={19} />
                <div>
                  <h3 className="font-bold text-ink">Support inbox</h3>
                  <p className="mt-1 text-sm text-muted">
                    help@caresync.example
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Example address for this preview only
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-lilac-soft p-5">
              <div className="flex items-start gap-3">
                <Clock3
                  aria-hidden="true"
                  className="mt-0.5 text-plum"
                  size={19}
                />
                <div>
                  <h3 className="font-bold text-ink">Support hours</h3>
                  <p className="mt-1 text-sm text-muted">
                    Monday to Friday · 9:00 AM–5:00 PM
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Bangladesh Standard Time · sample hours
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-[#efd9d8] bg-[#fff9f8] p-5">
              <div className="flex items-start gap-3">
                <ShieldAlert
                  aria-hidden="true"
                  className="mt-0.5 text-[#a73b37]"
                  size={19}
                />
                <div>
                  <h3 className="font-bold text-ink">Medical emergency?</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    CareSync is not an emergency service. Contact your local
                    emergency number or go to the nearest emergency department.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex min-h-36 items-center gap-3 rounded-xl border border-line bg-white p-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lilac text-plum">
                <MapPin aria-hidden="true" size={19} />
              </span>
              <div>
                <h3 className="font-bold text-ink">Online care discovery</h3>
                <p className="mt-1 text-sm leading-6 text-muted">
                  CareSync is a digital platform preview. No clinic address or
                  interactive map is configured.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
