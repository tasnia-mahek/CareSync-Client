"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  BarChart3,
  Building2,
  CalendarDays,
  ClipboardList,
  MapPin,
  Pencil,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { OperatorProfileForm } from "@/components/doctors/OperatorProfileForm";
import { requestServerApi } from "@/lib/server-api";

const emptySlot = {
  date: "",
  startTime: "",
  endTime: "",
  fee: "",
  mode: "In-Person",
};

function showDetail(value) {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "string") return value;
  if (value && typeof value === "object") return JSON.stringify(value);
  return "Not provided";
}

function SectionTitle({ icon: Icon, children }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <Icon aria-hidden="true" className="text-plum" size={20} />
      <h2 className="text-xl font-bold text-ink">{children}</h2>
    </div>
  );
}

function EmptyState({ children }) {
  return (
    <p className="rounded-xl border border-dashed border-line bg-white px-5 py-8 text-center text-sm text-muted">
      {children}
    </p>
  );
}

const profileStatusStyles = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-800",
  suspended: "bg-slate-200 text-slate-800",
};

const dashboardTabs = [
  { id: "slots", label: "Slots", icon: CalendarDays },
  { id: "queue", label: "My patients queue", icon: ClipboardList },
  { id: "analytics", label: "Analytics & earnings", icon: BarChart3 },
];

export function OperatorDashboard({ user }) {
  const [slots, setSlots] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [doctorProfile, setDoctorProfile] = useState(null);
  const [activeTab, setActiveTab] = useState("slots");
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [failedPhoto, setFailedPhoto] = useState("");
  const [slotForm, setSlotForm] = useState(emptySlot);
  const [editingSlotId, setEditingSlotId] = useState(null);
  const [documentForms, setDocumentForms] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSavingSlot, setIsSavingSlot] = useState(false);
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      requestServerApi("/operator/slots"),
      requestServerApi("/operator/queue"),
      requestServerApi("/operator/analytics"),
      requestServerApi("/doctors/me"),
    ])
      .then(([slotResult, queueResult, analyticsResult, profileResult]) => {
        if (!active) return;
        setSlots(slotResult.slots);
        setAppointments(queueResult.appointments);
        setAnalytics(analyticsResult);
        setDoctorProfile(profileResult.profile);
        setIsEditingProfile(!profileResult.profile);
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

  function changeSlotField(event) {
    const { name, value } = event.target;
    setSlotForm((current) => ({ ...current, [name]: value }));
  }

  async function saveSlot(event) {
    event.preventDefault();
    setIsSavingSlot(true);
    try {
      const result = await requestServerApi(
        editingSlotId
          ? `/operator/slots/${encodeURIComponent(editingSlotId)}`
          : "/operator/slots",
        {
          method: editingSlotId ? "PUT" : "POST",
          body: JSON.stringify({ ...slotForm, fee: Number(slotForm.fee) }),
        },
      );
      setSlots((current) =>
        editingSlotId
          ? current.map((slot) =>
              slot.id === editingSlotId ? result.slot : slot,
            )
          : [...current, result.slot].sort(
              (left, right) =>
                `${left.date}T${left.startTime}`.localeCompare(
                  `${right.date}T${right.startTime}`,
                ),
            ),
      );
      setSlotForm(emptySlot);
      setEditingSlotId(null);
      toast.success(editingSlotId ? "Slot updated." : "Slot created.");
    } catch (error) {
      toast.error(error.message || "Unable to save slot.");
    } finally {
      setIsSavingSlot(false);
    }
  }

  function startEditing(slot) {
    setEditingSlotId(slot.id);
    setSlotForm({
      date: slot.date,
      startTime: slot.startTime,
      endTime: slot.endTime,
      fee: String(slot.fee),
      mode: slot.mode,
    });
  }

  async function removeSlot(slot) {
    setBusyId(slot.id);
    try {
      await requestServerApi(`/operator/slots/${encodeURIComponent(slot.id)}`, {
        method: "DELETE",
      });
      setSlots((current) => current.filter((item) => item.id !== slot.id));
      if (editingSlotId === slot.id) {
        setEditingSlotId(null);
        setSlotForm(emptySlot);
      }
      toast.success("Slot removed.");
    } catch (error) {
      toast.error(error.message || "Unable to remove slot.");
    } finally {
      setBusyId(null);
    }
  }

  async function setAttendance(appointment, attended) {
    setBusyId(appointment.id);
    try {
      await requestServerApi(
        `/operator/appointments/${encodeURIComponent(appointment.id)}/attendance`,
        { method: "PATCH", body: JSON.stringify({ attended }) },
      );
      setAppointments((current) =>
        current.map((item) =>
          item.id === appointment.id ? { ...item, attended } : item,
        ),
      );
      toast.success(attended ? "Attendance marked." : "Attendance updated.");
    } catch (error) {
      toast.error(error.message || "Unable to update attendance.");
    } finally {
      setBusyId(null);
    }
  }

  async function advanceAppointment(appointment) {
    const status =
      appointment.status === "pending" ? "in_progress" : "completed";
    setBusyId(appointment.id);
    try {
      const result = await requestServerApi(
        `/operator/appointments/${encodeURIComponent(appointment.id)}/status`,
        { method: "PATCH", body: JSON.stringify({ status }) },
      );
      setAppointments((current) =>
        current.map((item) =>
          item.id === appointment.id ? result.appointment : item,
        ),
      );
      toast.success(
        status === "completed"
          ? "Appointment marked completed."
          : "Consultation started.",
      );
    } catch (error) {
      toast.error(error.message || "Unable to update appointment.");
    } finally {
      setBusyId(null);
    }
  }

  function updateDocumentForm(appointmentId, key, value) {
    setDocumentForms((current) => ({
      ...current,
      [appointmentId]: { ...current[appointmentId], [key]: value },
    }));
  }

  async function submitAppointmentDocument(appointment, kind, event) {
    event.preventDefault();
    const form = documentForms[appointment.id] || {};
    const isPrescription = kind === "prescription";
    const path = isPrescription ? "prescriptions" : "notes";
    const body = isPrescription
      ? { medications: form.medications || "", instructions: form.instructions || "" }
      : { body: form.note || "" };
    setBusyId(`${appointment.id}-${kind}`);
    try {
      await requestServerApi(
        `/operator/appointments/${encodeURIComponent(appointment.id)}/${path}`,
        { method: "POST", body: JSON.stringify(body) },
      );
      setDocumentForms((current) => ({
        ...current,
        [appointment.id]: {
          ...current[appointment.id],
          ...(isPrescription
            ? { medications: "", instructions: "" }
            : { note: "" }),
        },
      }));
      toast.success(isPrescription ? "Prescription issued." : "Consultation note saved.");
    } catch (error) {
      toast.error(error.message || "Unable to save this document.");
    } finally {
      setBusyId(null);
    }
  }

  const doctorName = doctorProfile?.operatorName || user.name;
  const doctorEmail = doctorProfile?.operatorEmail || user.email;
  const doctorInitials =
    doctorName
      ?.split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "D";
  const photoUrl = doctorProfile?.photoUrl;

  return (
    <div>
      <section className="site-container pt-8 sm:pt-10">
        <article className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-5 shadow-[0_12px_36px_rgba(42,20,48,0.07)] sm:flex-row sm:items-center sm:p-7">
          <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-lilac text-xl font-extrabold text-plum">
            {photoUrl && failedPhoto !== photoUrl ? (
              <Image
                alt=""
                className="size-full object-cover"
                height={80}
                onError={() => setFailedPhoto(photoUrl)}
                src={photoUrl}
                unoptimized
                width={80}
              />
            ) : (
              doctorInitials
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="eyebrow">Doctor dashboard</p>
            <h1 className="mt-1 truncate text-2xl font-extrabold tracking-[-0.04em] text-ink">
              {doctorName || "Doctor"}
            </h1>
            <p className="mt-1 truncate text-sm text-muted">{doctorEmail}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-lilac-soft px-3 py-1 text-xs font-bold text-plum">
                {doctorProfile?.department || "Department not set"}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${profileStatusStyles[doctorProfile?.status] || "bg-slate-100 text-slate-700"}`}
              >
                {doctorProfile?.status || (isLoading ? "Loading" : "Profile not submitted")}
              </span>
            </div>
          </div>
        </article>

        <article className="mt-4 rounded-2xl border border-line bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-ink">Profile details</h2>
              <p className="mt-1 text-sm text-muted">
                Your practice information and license record.
              </p>
            </div>
            <button
              className="button-secondary inline-flex items-center gap-2"
              onClick={() => setIsEditingProfile((editing) => !editing)}
              type="button"
            >
              <Pencil aria-hidden="true" size={16} />
              {isEditingProfile
                ? "Close profile form"
                : doctorProfile
                  ? "Edit profile"
                  : "Create profile"}
            </button>
          </div>
          {doctorProfile ? (
            <dl className="mt-4 grid gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-xs font-semibold text-muted">Clinic</dt>
                <dd className="mt-1 flex items-center gap-2 text-sm font-semibold text-ink">
                  <Building2 aria-hidden="true" className="shrink-0 text-plum" size={15} />
                  {doctorProfile.clinic || "Not provided"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted">Location</dt>
                <dd className="mt-1 flex items-center gap-2 text-sm font-semibold text-ink">
                  <MapPin aria-hidden="true" className="shrink-0 text-plum" size={15} />
                  {doctorProfile.location || "Not provided"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted">Fee · Experience</dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  ৳{Number(doctorProfile.fee || 0).toLocaleString()} · {doctorProfile.experience ?? 0} years
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted">Registration number</dt>
                <dd className="mt-1 truncate text-sm font-semibold text-ink">
                  {doctorProfile.registrationNumber || "Not provided"}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="mt-4 border-t border-line pt-4 text-sm text-muted">
              {isLoading
                ? "Loading your doctor profile..."
                : "Create your doctor profile to add your practice details and submit your license for review."}
            </p>
          )}
        </article>
      </section>
      {isEditingProfile && (
        <OperatorProfileForm
          onCancel={() => setIsEditingProfile(false)}
          onProfileSaved={(profile) => {
            setDoctorProfile(profile);
            setFailedPhoto("");
            setIsEditingProfile(false);
          }}
        />
      )}
      <section className="site-container pb-10">
        <div className="grid gap-8">
          <div
            aria-label="Operator dashboard sections"
            className="flex gap-2 overflow-x-auto border-b border-line pb-2"
            role="tablist"
          >
            {dashboardTabs.map(({ id, label, icon: Icon }) => (
              <button
                aria-controls={`${id}-panel`}
                aria-selected={activeTab === id}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${
                  activeTab === id
                    ? "bg-plum text-white"
                    : "bg-white text-muted hover:bg-lilac-soft hover:text-plum"
                }`}
                id={`${id}-tab`}
                key={id}
                onClick={() => setActiveTab(id)}
                role="tab"
                type="button"
              >
                <Icon aria-hidden="true" size={17} />
                {label}
              </button>
            ))}
          </div>
          <section
            aria-labelledby="slots-tab"
            hidden={activeTab !== "slots"}
            id="slots-panel"
            role="tabpanel"
            tabIndex={0}
          >
            <SectionTitle icon={CalendarDays}>
              <span id="slots-heading">Your slots</span>
            </SectionTitle>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)]">
              <form
                className="rounded-2xl border border-line bg-white p-5 sm:p-6"
                onSubmit={saveSlot}
              >
                <h3 className="mb-4 font-bold text-ink">
                  {editingSlotId ? "Edit slot" : "Create a slot"}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-semibold text-ink">
                    Date
                    <input
                      className="field-control mt-2"
                      name="date"
                      onChange={changeSlotField}
                      required
                      type="date"
                      value={slotForm.date}
                    />
                  </label>
                  <label className="text-sm font-semibold text-ink">
                    Visit mode
                    <select
                      className="field-control mt-2"
                      name="mode"
                      onChange={changeSlotField}
                      value={slotForm.mode}
                    >
                      <option>In-Person</option>
                      <option>Online</option>
                    </select>
                  </label>
                  <label className="text-sm font-semibold text-ink">
                    Start time
                    <input
                      className="field-control mt-2"
                      name="startTime"
                      onChange={changeSlotField}
                      required
                      type="time"
                      value={slotForm.startTime}
                    />
                  </label>
                  <label className="text-sm font-semibold text-ink">
                    End time
                    <input
                      className="field-control mt-2"
                      name="endTime"
                      onChange={changeSlotField}
                      required
                      type="time"
                      value={slotForm.endTime}
                    />
                  </label>
                  <label className="text-sm font-semibold text-ink sm:col-span-2">
                    Fee (৳)
                    <input
                      className="field-control mt-2"
                      min="0"
                      name="fee"
                      onChange={changeSlotField}
                      required
                      step="1"
                      type="number"
                      value={slotForm.fee}
                    />
                  </label>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    className="button-primary disabled:opacity-60"
                    disabled={isSavingSlot}
                    type="submit"
                  >
                    {isSavingSlot
                      ? "Saving..."
                      : editingSlotId
                        ? "Update slot"
                        : "Create slot"}
                  </button>
                  {editingSlotId && (
                    <button
                      className="button-secondary"
                      onClick={() => {
                        setEditingSlotId(null);
                        setSlotForm(emptySlot);
                      }}
                      type="button"
                    >
                      Stop editing
                    </button>
                  )}
                </div>
              </form>
              <div className="grid content-start gap-3">
                {isLoading ? (
                  <EmptyState>Loading slots...</EmptyState>
                ) : slots.length ? (
                  slots.map((slot) => (
                    <article
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white p-4"
                      key={slot.id}
                    >
                      <div>
                        <p className="font-bold text-ink">
                          {slot.date} · {slot.startTime}–{slot.endTime}
                        </p>
                        <p className="mt-1 text-sm text-muted">
                          {slot.mode} · ৳{Number(slot.fee).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          className="button-secondary !min-h-9 !px-3 !text-xs"
                          onClick={() => startEditing(slot)}
                          type="button"
                        >
                          Edit
                        </button>
                        <button
                          aria-label={`Remove slot on ${slot.date} at ${slot.startTime}`}
                          className="button-secondary inline-flex !min-h-9 items-center gap-1 !px-3 !text-xs"
                          disabled={busyId === slot.id}
                          onClick={() => removeSlot(slot)}
                          type="button"
                        >
                          <Trash2 aria-hidden="true" size={14} />
                          Remove
                        </button>
                      </div>
                    </article>
                  ))
                ) : (
                  <EmptyState>No slots yet. Add one to manage your schedule.</EmptyState>
                )}
              </div>
            </div>
          </section>

          <section
            aria-labelledby="queue-tab"
            hidden={activeTab !== "queue"}
            id="queue-panel"
            role="tabpanel"
            tabIndex={0}
          >
            <SectionTitle icon={ClipboardList}>
              <span id="queue-heading">My patients queue</span>
            </SectionTitle>
            {isLoading ? (
              <EmptyState>Loading patient queue...</EmptyState>
            ) : appointments.length ? (
              <div className="grid gap-4">
                {appointments.map((appointment) => {
                  const status = appointment.status || "pending";
                  const form = documentForms[appointment.id] || {};
                  const canAdvance = ["pending", "in_progress"].includes(status);
                  return (
                    <article
                      className="rounded-2xl border border-line bg-white p-5 sm:p-6"
                      key={appointment.id}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="font-bold text-ink">
                            {appointment.patientName || "Patient"}
                          </h3>
                          <p className="mt-1 text-sm text-muted">
                            {appointment.date || appointment.startAt || "Date not provided"}
                            {appointment.startTime ? ` · ${appointment.startTime}` : ""}
                          </p>
                        </div>
                        <span className="rounded-full bg-lilac px-3 py-1 text-xs font-bold capitalize text-plum">
                          {status.replaceAll("_", " ")}
                        </span>
                      </div>
                      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-wide text-muted">
                            Medical history
                          </dt>
                          <dd className="mt-1 whitespace-pre-wrap text-sm leading-6 text-ink">
                            {showDetail(appointment.medicalHistory)}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-wide text-muted">
                            Symptom logs
                          </dt>
                          <dd className="mt-1 whitespace-pre-wrap text-sm leading-6 text-ink">
                            {showDetail(appointment.symptomLogs)}
                          </dd>
                        </div>
                      </dl>
                      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                        <button
                          className="button-secondary !min-h-9 !px-3 !text-xs"
                          disabled={busyId === appointment.id}
                          onClick={() => setAttendance(appointment, !appointment.attended)}
                          type="button"
                        >
                          {appointment.attended ? "Mark absent" : "Mark attended"}
                        </button>
                        {canAdvance && (
                          <button
                            className="button-primary !min-h-9 !px-3 !text-xs"
                            disabled={busyId === appointment.id}
                            onClick={() => advanceAppointment(appointment)}
                            type="button"
                          >
                            {status === "pending"
                              ? "Start consultation"
                              : "Complete consultation"}
                          </button>
                        )}
                        <span className="text-xs text-muted">
                          Attendance: {appointment.attended ? "Attended" : "Not marked"}
                        </span>
                      </div>
                      <div className="mt-5 grid gap-4 lg:grid-cols-2">
                        <form
                          className="rounded-xl bg-lilac/30 p-4"
                          onSubmit={(event) =>
                            submitAppointmentDocument(appointment, "prescription", event)
                          }
                        >
                          <h4 className="mb-3 text-sm font-bold text-ink">
                            Issue digital prescription
                          </h4>
                          <label className="block text-xs font-semibold text-ink">
                            Medications and dosage
                            <textarea
                              className="field-control mt-2 min-h-24 resize-y"
                              onChange={(event) =>
                                updateDocumentForm(
                                  appointment.id,
                                  "medications",
                                  event.target.value,
                                )
                              }
                              required
                              value={form.medications || ""}
                            />
                          </label>
                          <label className="mt-3 block text-xs font-semibold text-ink">
                            Instructions
                            <textarea
                              className="field-control mt-2 min-h-16 resize-y"
                              onChange={(event) =>
                                updateDocumentForm(
                                  appointment.id,
                                  "instructions",
                                  event.target.value,
                                )
                              }
                              value={form.instructions || ""}
                            />
                          </label>
                          <button
                            className="button-primary mt-3 !min-h-9 !px-3 !text-xs"
                            disabled={busyId === `${appointment.id}-prescription`}
                            type="submit"
                          >
                            Issue prescription
                          </button>
                        </form>
                        <form
                          className="rounded-xl bg-lilac/30 p-4"
                          onSubmit={(event) =>
                            submitAppointmentDocument(appointment, "note", event)
                          }
                        >
                          <h4 className="mb-3 text-sm font-bold text-ink">
                            Consultation notes
                          </h4>
                          <label className="block text-xs font-semibold text-ink">
                            Note for the patient
                            <textarea
                              className="field-control mt-2 min-h-36 resize-y"
                              onChange={(event) =>
                                updateDocumentForm(
                                  appointment.id,
                                  "note",
                                  event.target.value,
                                )
                              }
                              required
                              value={form.note || ""}
                            />
                          </label>
                          <button
                            className="button-primary mt-3 !min-h-9 !px-3 !text-xs"
                            disabled={busyId === `${appointment.id}-note`}
                            type="submit"
                          >
                            Save consultation note
                          </button>
                        </form>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <EmptyState>No patients in your queue.</EmptyState>
            )}
          </section>

          <section
            aria-labelledby="analytics-tab"
            hidden={activeTab !== "analytics"}
            id="analytics-panel"
            role="tabpanel"
            tabIndex={0}
          >
            <SectionTitle icon={BarChart3}>
              <span id="analytics-heading">Analytics & earnings</span>
            </SectionTitle>
            {isLoading ? (
              <EmptyState>Loading analytics...</EmptyState>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Metric label="Total appointments" value={analytics?.totalAppointments ?? 0} />
                <Metric
                  label="Revenue"
                  value={`৳${Number(analytics?.revenue ?? 0).toLocaleString()}`}
                />
                <Metric
                  label="Average feedback"
                  value={
                    analytics?.averageFeedback == null
                      ? "No ratings"
                      : `${Number(analytics.averageFeedback).toFixed(1)} / 5`
                  }
                />
                <Metric label="Feedback responses" value={analytics?.feedbackCount ?? 0} />
              </div>
            )}
          </section>
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <article className="rounded-2xl border border-line bg-white p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 text-2xl font-extrabold tracking-tight text-ink">{value}</p>
    </article>
  );
}
