import { MapPin, ShieldAlert, Phone } from "lucide-react";
import { ContactForm } from "@/components/shared/ContactForm";
import { PageIntro } from "@/components/shared/PageIntro";

export const metadata = {
  title: "Contact CareSync",
  description:
    "Contact CareSync support and find Bangladesh emergency and health hotlines.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        description="Send a support request and find important Bangladesh health and emergency contacts."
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
              Submit a support ticket and keep its reference for follow-up.
            </p>
            <ContactForm />
          </div>
          <aside className="space-y-4">
            <div className="rounded-xl bg-lilac-soft p-5">
              <div className="flex items-start gap-3">
                <Phone aria-hidden="true" className="mt-0.5 text-plum" size={19} />
                <div>
                  <h3 className="font-bold text-ink">Health advice hotline</h3>
                  <a className="mt-1 block text-sm font-semibold text-plum" href="tel:16263">
                    16263 · Bangladesh health hotline
                  </a>
                  <p className="mt-1 text-xs text-muted">For health information, not emergencies.</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-lilac-soft p-5">
              <div className="flex items-start gap-3">
                <ShieldAlert
                  aria-hidden="true"
                  className="mt-0.5 text-plum"
                  size={19}
                />
                <div>
                  <h3 className="font-bold text-ink">Emergency hotline</h3>
                  <p className="mt-1 text-sm text-muted">
                    Bangladesh National Emergency Service
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Call <a className="font-bold text-plum" href="tel:999">999</a> for urgent emergencies.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-[#efd9d8] bg-[#fff9f8] p-5">
              <div className="flex items-start gap-3">
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 text-[#a73b37]"
                  size={19}
                />
                <div>
                  <h3 className="font-bold text-ink">Outside Bangladesh?</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    Contact your local emergency number or go to the nearest
                    emergency department. CareSync is not an emergency service.
                  </p>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-line bg-white">
              <div className="flex items-center gap-2 p-4">
                <MapPin aria-hidden="true" className="text-plum" size={19} />
                <div>
                  <h3 className="font-bold text-ink">CareSync service area</h3>
                  <p className="text-xs text-muted">Online care discovery · Bangladesh</p>
                </div>
              </div>
              <iframe
                className="h-56 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer"
                src="https://www.openstreetmap.org/export/embed.html?bbox=90.320%2C23.680%2C90.440%2C23.840&layer=mapnik&marker=23.7806%2C90.4070"
                title="Map centered on Dhaka, Bangladesh"
              />
              <a
                className="block p-3 text-xs font-semibold text-plum hover:underline"
                href="https://www.openstreetmap.org/?mlat=23.7806&mlon=90.4070#map=12/23.7806/90.4070"
                rel="noreferrer"
                target="_blank"
              >
                Open map
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
