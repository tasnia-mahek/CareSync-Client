"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { ArrowRight, CalendarCheck2, Search, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { requestPublicApi } from "@/lib/server-api";

export function HomeHero() {
  const [specialty, setSpecialty] = useState("");
  const [city, setCity] = useState("");
  const [spotlight, setSpotlight] = useState({ doctor: null, slots: [] });
  const router = useRouter();

  useEffect(() => {
    let active = true;
    requestPublicApi("/doctors/featured?limit=1")
      .then(async (result) => {
        const doctor = result.doctors[0];
        if (!doctor) {
          if (active) setSpotlight({ doctor: null, slots: [] });
          return;
        }
        const slotResult = await requestPublicApi(
          `/doctors/${encodeURIComponent(doctor.id)}/slots`,
        );
        if (active) {
          setSpotlight({ doctor, slots: slotResult.slots.slice(0, 3) });
        }
      })
      .catch((error) => {
        if (active) {
          toast.error(error.message || "Unable to load featured specialist.");
        }
      });
    return () => {
      active = false;
    };
  }, []);

  function searchDoctors(event) {
    event.preventDefault();

    const query = new URLSearchParams();
    if (specialty.trim()) query.set("specialty", specialty.trim());
    if (city.trim()) query.set("city", city.trim());
    if (!specialty.trim() && !city.trim()) {
      toast.info("Add a specialty or city to start your search.");
    }

    router.push(`/doctors${query.size ? `?${query.toString()}` : ""}`);
  }

  return (
    <section className="overflow-hidden bg-[linear-gradient(135deg,#2a1430_0%,#55204f_50%,#8a3d7c_100%)] text-white">
      <div className="site-container grid items-center gap-10 py-12 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#f1e1ef]">
            <ShieldCheck aria-hidden="true" size={15} />
            Trusted specialists, care that fits your day
          </div>
          <h1 className="max-w-2xl text-[clamp(2.6rem,6vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.065em]">
            Your doctor,
            <br className="hidden sm:block" /> one tap away
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#f1e1ef] sm:text-[1.18rem]">
            Find verified specialists, pick a time and book online or in
            person.
          </p>

          <form
            className="mt-7 flex flex-col gap-2 rounded-xl bg-white p-2 sm:flex-row"
            onSubmit={searchDoctors}
          >
            <label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-lilac-soft px-3 text-muted focus-within:ring-2 focus-within:ring-plum">
              <Search aria-hidden="true" className="shrink-0 text-plum" size={18} />
              <input
                aria-label="Specialty"
                className="min-h-11 w-full min-w-0 border-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
                onChange={(event) => setSpecialty(event.target.value)}
                placeholder="Specialty"
                value={specialty}
              />
            </label>
            <label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-lilac-soft px-3 text-muted focus-within:ring-2 focus-within:ring-plum">
              <span aria-hidden="true" className="text-plum">
                <svg
                  fill="none"
                  height="18"
                  viewBox="0 0 24 24"
                  width="18"
                >
                  <path
                    d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="12"
                    cy="10"
                    r="2.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
              </span>
              <input
                aria-label="City"
                className="min-h-11 w-full min-w-0 border-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
                onChange={(event) => setCity(event.target.value)}
                placeholder="City"
                value={city}
              />
            </label>
            <Button
              className="!min-h-11 !rounded-lg !bg-gold !px-5 !font-bold !text-ink hover:!bg-[#f1c875]"
              type="submit"
              variant="primary"
            >
              Search doctors
            </Button>
          </form>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#ead7e8]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck aria-hidden="true" size={14} />
              Verified clinicians
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarCheck2 aria-hidden="true" size={14} />
              Convenient appointments
            </span>
          </div>
        </motion.div>

        <motion.aside
          animate={{ opacity: 1, x: 0 }}
          className="mx-auto w-full max-w-[410px] rounded-xl bg-white p-6 text-ink shadow-[0_12px_32px_rgba(5,25,40,0.22)] sm:p-7"
          initial={{ opacity: 0, x: 18 }}
          transition={{ delay: 0.12, duration: 0.55, ease: "easeOut" }}
        >
          {spotlight.doctor ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-muted">
                    Verified specialist
                  </p>
                  <p className="mt-1 text-xs text-plum">
                    {spotlight.doctor.department} · {spotlight.doctor.location}
                  </p>
                </div>
                <span className="rounded-full bg-[#eef6ee] px-2.5 py-1 text-[0.7rem] font-bold text-[#3d714b]">
                  Verified
                </span>
              </div>
              <h2 className="mt-3 text-[1.55rem] font-bold tracking-[-0.05em]">
                {spotlight.doctor.operatorName}
              </h2>
              <p className="mt-1 line-clamp-2 text-sm text-muted">
                {spotlight.doctor.experience
                  ? `${spotlight.doctor.experience} years of experience`
                  : spotlight.doctor.bio || "Profile verified by CareSync"}
              </p>
              {spotlight.slots.length ? (
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {spotlight.slots.map((slot) => (
                    <span
                      className="flex min-h-11 items-center justify-center rounded-lg bg-lilac px-2 text-xs font-bold text-ink sm:text-sm"
                      key={slot.id}
                    >
                      {slot.date} · {slot.startTime}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-5 rounded-lg bg-lilac-soft p-3 text-xs text-muted">
                  No upcoming times are currently listed.
                </p>
              )}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                <p className="text-sm font-semibold text-muted">
                  Consultation from ৳{Number(spotlight.doctor.fee).toLocaleString()}
                </p>
                <button
                  className="inline-flex items-center gap-1 text-sm font-bold text-plum hover:text-ink"
                  onClick={() => router.push("/doctors")}
                  type="button"
                >
                  View profile <ArrowRight aria-hidden="true" size={16} />
                </button>
              </div>
            </>
          ) : (
            <div className="flex min-h-64 flex-col justify-center">
              <p className="text-sm font-semibold text-plum">
                Verified specialist directory
              </p>
              <h2 className="mt-3 text-[1.55rem] font-bold tracking-[-0.05em]">
                Find care that fits your day
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Explore verified profiles and available appointments.
              </p>
              <button
                className="mt-6 inline-flex items-center gap-1 self-start text-sm font-bold text-plum hover:text-ink"
                onClick={() => router.push("/doctors")}
                type="button"
              >
                Browse doctors <ArrowRight aria-hidden="true" size={16} />
              </button>
            </div>
          )}
        </motion.aside>
      </div>
    </section>
  );
}
