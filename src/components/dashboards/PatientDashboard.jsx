"use client";

import { useEffect, useState } from "react";
import {
  CalendarClock,
  FileDown,
  Pill,
  ReceiptText,
  Stethoscope,
} from "lucide-react";
import { toast } from "sonner";
import { downloadServerApi, requestServerApi } from "@/lib/server-api";

const statusStyles = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-emerald-100 text-emerald-800",
  completed: "bg-slate-100 text-slate-700",
  cancelled: "bg-red-100 text-red-800",
};

function formatDate(value) {
  if (!value) return "Date not provided";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
}

function appointmentDate(appointment) {
  return appointment.startAt || appointment.date;
}

function AppointmentCard({
  appointment,
  onCancel,
  onPay,
  cancellingId,
  payingId,
}) {
  const status = String(appointment.status || "pending").toLowerCase();
  const paymentStatus = String(appointment.paymentStatus || "unpaid").toLowerCase();
  return (
    <article className="rounded-2xl border border-line bg-white p-5 shadow-[0_10px_30px_rgba(42,20,48,0.05)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-lilac text-plum">
            <Stethoscope aria-hidden="true" size={20} />
          </span>
          <div>
            <h3 className="font-bold text-ink">
              {appointment.doctorName || "CareSync doctor"}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {appointment.department || appointment.specialty || "Specialist"}
            </p>
          </div>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${statusStyles[status] || "bg-slate-100 text-slate-700"}`}
        >
          {status.replaceAll("_", " ")}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
        <span>{formatDate(appointmentDate(appointment))}</span>
        {appointment.startTime && <span>{appointment.startTime}</span>}
        {appointment.mode && <span>{appointment.mode}</span>}
        {appointment.clinic && <span>{appointment.clinic}</span>}
      </div>
      {status === "pending" && paymentStatus !== "paid" && (
        <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-line pt-4">
          <button
            className="button-primary !min-h-10 !px-4 !text-sm disabled:opacity-60"
            disabled={payingId === appointment.id || paymentStatus === "pending"}
            onClick={() => onPay(appointment)}
            type="button"
          >
            {paymentStatus === "pending"
              ? "Payment processing"
              : payingId === appointment.id
                ? "Opening payment..."
                : "Pay now"}
          </button>
          {paymentStatus !== "pending" && (
            <button
              className="button-secondary !min-h-10 !px-4 !text-sm disabled:opacity-60"
              disabled={cancellingId === appointment.id || payingId === appointment.id}
              onClick={() => onCancel(appointment)}
              type="button"
            >
              {cancellingId === appointment.id
                ? "Cancelling..."
                : "Cancel appointment"}
            </button>
          )}
        </div>
      )}
    </article>
  );
}

function EmptyState({ children }) {
  return (
    <p className="rounded-xl border border-dashed border-line bg-white px-5 py-8 text-center text-sm text-muted">
      {children}
    </p>
  );
}

export function PatientDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [payingId, setPayingId] = useState(null);

  useEffect(() => {
    let active = true;
    requestServerApi("/patient/dashboard")
      .then((result) => {
        if (active) setDashboard(result);
      })
      .catch((error) => {
        if (active) toast.error(error.message || "Unable to load your dashboard.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function cancelAppointment(appointment) {
    const previousStatus = appointment.status;
    setCancellingId(appointment.id);
    setDashboard((current) => ({
      ...current,
      appointments: current.appointments.map((item) =>
        item.id === appointment.id ? { ...item, status: "cancelled" } : item,
      ),
    }));
    try {
      const result = await requestServerApi(
        `/patient/appointments/${encodeURIComponent(appointment.id)}/cancel`,
        { method: "PATCH" },
      );
      setDashboard((current) => ({
        ...current,
        appointments: current.appointments.map((item) =>
          item.id === appointment.id ? result.appointment : item,
        ),
      }));
      toast.success("Appointment cancelled.");
    } catch (error) {
      setDashboard((current) => ({
        ...current,
        appointments: current.appointments.map((item) =>
          item.id === appointment.id ? { ...item, status: previousStatus } : item,
        ),
      }));
      toast.error(error.message || "Unable to cancel appointment.");
    } finally {
      setCancellingId(null);
    }
  }

  async function payForAppointment(appointment) {
    setPayingId(appointment.id);
    try {
      const result = await requestServerApi("/payments/sslcommerz/session", {
        method: "POST",
        body: JSON.stringify({ appointmentId: appointment.id }),
      });
      window.location.assign(result.gatewayUrl);
    } catch (error) {
      toast.error(error.message || "Unable to start payment.");
      setPayingId(null);
    }
  }

  async function download(path, filename) {
    try {
      await downloadServerApi(path, filename);
    } catch (error) {
      toast.error(error.message || "Unable to download this file.");
    }
  }

  const appointments = dashboard?.appointments || [];
  const upcoming = appointments.filter(
    ({ status }) => !["completed", "cancelled"].includes(status),
  );
  const completed = appointments.filter(({ status }) =>
    ["completed", "cancelled"].includes(status),
  );

  return (
    <section className="site-container py-8 sm:py-10">
      <div className="mb-8">
        <p className="eyebrow">Your CareSync</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.05em] text-ink">
          Patient dashboard
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Keep track of your appointments, payments, prescriptions, and care notes.
        </p>
      </div>

      <div className="grid gap-8">
        <section aria-labelledby="appointments-heading">
          <div className="mb-4 flex items-center gap-2">
            <CalendarClock aria-hidden="true" className="text-plum" size={20} />
            <h2 className="text-xl font-bold text-ink" id="appointments-heading">
              My appointments
            </h2>
          </div>
          {isLoading ? (
            <EmptyState>Loading appointments...</EmptyState>
          ) : (
            <div className="grid gap-6">
              <div>
                <h3 className="mb-3 text-sm font-bold text-ink">Upcoming</h3>
                {upcoming.length ? (
                  <div className="grid gap-3 md:grid-cols-2">
                    {upcoming.map((appointment) => (
                      <AppointmentCard
                        appointment={appointment}
                        cancellingId={cancellingId}
                        key={appointment.id}
                        onCancel={cancelAppointment}
                        onPay={payForAppointment}
                        payingId={payingId}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState>No upcoming appointments.</EmptyState>
                )}
              </div>
              <div>
                <h3 className="mb-3 text-sm font-bold text-ink">
                  Completed and cancelled
                </h3>
                {completed.length ? (
                  <div className="grid gap-3 md:grid-cols-2">
                    {completed.map((appointment) => (
                      <AppointmentCard
                        appointment={appointment}
                        cancellingId={cancellingId}
                        key={appointment.id}
                        onCancel={cancelAppointment}
                        onPay={payForAppointment}
                        payingId={payingId}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState>No completed appointments yet.</EmptyState>
                )}
              </div>
            </div>
          )}
        </section>

        <section aria-labelledby="payments-heading">
          <div className="mb-4 flex items-center gap-2">
            <ReceiptText aria-hidden="true" className="text-plum" size={20} />
            <h2 className="text-xl font-bold text-ink" id="payments-heading">
              Payment history
            </h2>
          </div>
          {isLoading ? (
            <EmptyState>Loading payment history...</EmptyState>
          ) : dashboard?.payments?.length ? (
            <div className="overflow-hidden rounded-2xl border border-line bg-white">
              {dashboard.payments.map((payment) => (
                <article
                  className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-4 last:border-b-0 sm:px-5"
                  key={payment.id}
                >
                  <div>
                    <p className="font-bold text-ink">
                      {payment.provider || "CareSync payment"}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {payment.transactionId || payment.id} · {formatDate(payment.createdAt)}
                    </p>
                    {payment.bookingReference && (
                      <p className="mt-1 text-xs text-muted">
                        Booking {payment.bookingReference}
                      </p>
                    )}
                    <p className="mt-1 text-sm capitalize text-muted">
                      {payment.status || "Status unavailable"}
                      {payment.result ? ` · ${payment.result.replaceAll("_", " ")}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-bold text-ink">
                      {payment.currency || "BDT"}{" "}
                      {Number(payment.amount || 0).toLocaleString()}
                    </p>
                    {payment.status === "paid" && (
                      <button
                        aria-label="Download receipt"
                        className="button-secondary inline-flex !min-h-10 items-center gap-2 !px-3 !text-sm"
                        onClick={() =>
                          download(
                            `/patient/payments/${encodeURIComponent(payment.id)}/receipt`,
                            `caresync-receipt-${payment.id}.txt`,
                          )
                        }
                        type="button"
                      >
                        <FileDown aria-hidden="true" size={16} />
                        Receipt
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState>No payment records yet.</EmptyState>
          )}
        </section>

        <section aria-labelledby="prescriptions-heading">
          <div className="mb-4 flex items-center gap-2">
            <Pill aria-hidden="true" className="text-plum" size={20} />
            <h2 className="text-xl font-bold text-ink" id="prescriptions-heading">
              Digital prescriptions
            </h2>
          </div>
          {isLoading ? (
            <EmptyState>Loading prescriptions...</EmptyState>
          ) : dashboard?.prescriptions?.length ? (
            <div className="grid gap-3 md:grid-cols-2">
              {dashboard.prescriptions.map((prescription) => (
                <article
                  className="rounded-2xl border border-line bg-white p-5"
                  key={prescription.id}
                >
                  <p className="font-bold text-ink">
                    {prescription.doctorName || "CareSync doctor"}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {formatDate(prescription.createdAt)}
                  </p>
                  <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-ink">
                    {prescription.medications}
                  </p>
                  {prescription.instructions && (
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-muted">
                      {prescription.instructions}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <EmptyState>No prescriptions yet.</EmptyState>
          )}
        </section>

        <section aria-labelledby="notes-heading">
          <div className="mb-4 flex items-center gap-2">
            <FileDown aria-hidden="true" className="text-plum" size={20} />
            <h2 className="text-xl font-bold text-ink" id="notes-heading">
              Consultation notes
            </h2>
          </div>
          {isLoading ? (
            <EmptyState>Loading consultation notes...</EmptyState>
          ) : dashboard?.consultationNotes?.length ? (
            <div className="grid gap-3 md:grid-cols-2">
              {dashboard.consultationNotes.map((note) => (
                <article
                  className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-line bg-white p-5"
                  key={note.id}
                >
                  <div>
                    <p className="font-bold text-ink">
                      {note.doctorName || "CareSync doctor"}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {formatDate(note.createdAt)}
                    </p>
                    <p className="mt-3 line-clamp-3 whitespace-pre-wrap text-sm leading-6 text-muted">
                      {note.body}
                    </p>
                  </div>
                  <button
                    className="button-secondary inline-flex !min-h-10 shrink-0 items-center gap-2 !px-3 !text-sm"
                    onClick={() =>
                      download(
                        `/patient/consultation-notes/${encodeURIComponent(note.id)}/download`,
                        `caresync-consultation-${note.id}.txt`,
                      )
                    }
                    type="button"
                  >
                    <FileDown aria-hidden="true" size={16} />
                    Download
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState>No consultation notes yet.</EmptyState>
          )}
        </section>
      </div>
    </section>
  );
}
