"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { requestPublicApi, requestServerApi } from "@/lib/server-api";

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function BookingForm({ doctorId }) {
  const router = useRouter();
  const [doctor, setDoctor] = useState(null);
  const [slots, setSlots] = useState([]);
  const [slotId, setSlotId] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      requestPublicApi(`/doctors/${encodeURIComponent(doctorId)}`),
      requestPublicApi(`/doctors/${encodeURIComponent(doctorId)}/slots`),
    ])
      .then(([doctorResult, slotResult]) => {
        if (!active) return;
        setDoctor(doctorResult.doctor);
        setSlots(slotResult.slots);
      })
      .catch((error) => {
        if (active) toast.error(error.message || "Unable to load this doctor's schedule.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [doctorId]);

  async function submitBooking(event) {
    event.preventDefault();
    if (!slotId) {
      toast.error("Choose an appointment time.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await requestServerApi("/patient/appointments", {
        method: "POST",
        body: JSON.stringify({ slotId, symptoms }),
      });
      try {
        const payment = await requestServerApi("/payments/sslcommerz/session", {
          method: "POST",
          body: JSON.stringify({ appointmentId: result.appointment.id }),
        });
        window.location.assign(payment.gatewayUrl);
      } catch (error) {
        toast.error(
          `Booking ${result.appointment.bookingReference} was saved, but payment could not start: ${error.message}`,
        );
        router.push("/dashboard/patient");
      }
    } catch (error) {
      toast.error(error.message || "Unable to request this appointment.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const groupedSlots = slots.reduce((groups, slot) => {
    groups[slot.date] = [...(groups[slot.date] || []), slot];
    return groups;
  }, {});

  return (
    <section className="site-container py-8 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">Book a consultation</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.05em] text-ink">
          Choose a time with your specialist
        </h1>

        {doctor && (
          <article className="mt-6 flex items-center gap-4 rounded-2xl border border-line bg-white p-4">
            {doctor.photoUrl ? (
              <Image
                alt=""
                className="size-16 rounded-full object-cover"
                height={64}
                src={doctor.photoUrl}
                unoptimized
                width={64}
              />
            ) : (
              <span className="flex size-16 items-center justify-center rounded-full bg-lilac text-lg font-bold text-plum">
                {(doctor.operatorName || "D")
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((part) => part[0])
                  .join("")
                  .toUpperCase()}
              </span>
            )}
            <div>
              <h2 className="font-bold text-ink">{doctor.operatorName}</h2>
              <p className="text-sm text-muted">
                {doctor.department} · {doctor.location}
              </p>
              <p className="mt-1 text-sm font-semibold text-plum">
                ৳{Number(doctor.fee).toLocaleString()} consultation
              </p>
            </div>
          </article>
        )}

        <form
          className="mt-5 rounded-2xl border border-line bg-white p-5 sm:p-7"
          onSubmit={submitBooking}
        >
          <fieldset>
            <legend className="font-bold text-ink">Available appointments</legend>
            {isLoading ? (
              <p className="mt-4 text-sm text-muted">Loading available times...</p>
            ) : Object.keys(groupedSlots).length ? (
              <div className="mt-4 grid gap-5">
                {Object.entries(groupedSlots).map(([date, daySlots]) => (
                  <div key={date}>
                    <h3 className="mb-2 text-sm font-semibold text-muted">
                      {formatDate(date)}
                    </h3>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {daySlots.map((slot) => (
                        <label
                          className={`cursor-pointer rounded-xl border p-3 text-sm transition-colors ${
                            slotId === slot.id
                              ? "border-plum bg-lilac-soft"
                              : "border-line hover:border-plum"
                          }`}
                          key={slot.id}
                        >
                          <input
                            checked={slotId === slot.id}
                            className="sr-only"
                            name="slot"
                            onChange={() => setSlotId(slot.id)}
                            type="radio"
                            value={slot.id}
                          />
                          <span className="block font-bold text-ink">
                            {slot.startTime}–{slot.endTime}
                          </span>
                          <span className="mt-1 block text-xs text-muted">
                            {slot.mode} · ৳{Number(slot.fee).toLocaleString()}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 rounded-lg bg-lilac-soft p-4 text-sm text-muted">
                No future appointments are available. Please check back later.
              </p>
            )}
          </fieldset>

          <label className="mt-6 block text-sm font-semibold text-ink">
            Symptoms or reason for visit
            <textarea
              className="field-control mt-2 min-h-32 resize-y"
              maxLength={3000}
              onChange={(event) => setSymptoms(event.target.value)}
              placeholder="Briefly describe what you would like to discuss."
              required
              value={symptoms}
            />
          </label>
          <p className="mt-2 text-xs leading-5 text-muted">
            Share only the information needed for your consultation. This form
            is not for emergencies.
          </p>
          <button
            className="button-primary mt-5 w-full disabled:opacity-60 sm:w-auto"
            disabled={isLoading || isSubmitting || !slots.length}
            type="submit"
          >
            {isSubmitting ? "Requesting..." : "Request appointment"}
          </button>
        </form>
      </div>
    </section>
  );
}
