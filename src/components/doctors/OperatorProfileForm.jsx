"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { requestServerApi } from "@/lib/server-api";

const emptyProfile = {
  photoUrl: "",
  department: "",
  clinic: "",
  location: "",
  fee: "",
  experience: "",
  bio: "",
  registrationNumber: "",
  licenseDocumentUrl: "",
};

const statusStyles = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-800",
  suspended: "bg-slate-200 text-slate-800",
};

export function OperatorProfileForm({ onCancel, onProfileSaved }) {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState(emptyProfile);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;

    requestServerApi("/doctors/me")
      .then(({ profile: savedProfile }) => {
        if (!active) {
          return;
        }

        setProfile(savedProfile);
        if (savedProfile) {
          setForm(
            Object.fromEntries(
              Object.keys(emptyProfile).map((key) => [
                key,
                String(savedProfile[key] ?? ""),
              ]),
            ),
          );
        }
      })
      .catch((error) => toast.error(error.message))
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSaving(true);

    const body = {
      ...form,
      fee: Number(form.fee),
      experience: Number(form.experience),
    };

    try {
      const method = profile ? "PUT" : "POST";
      const result = await requestServerApi("/doctors/me", {
        method,
        body: JSON.stringify(body),
      });
      setProfile(result.profile);
      onProfileSaved?.(result.profile);
      toast.success(
        result.profile.status === "suspended"
          ? "Profile saved. An administrator must reactivate your account."
          : result.profile.status === "approved"
            ? "Profile saved. Your verification status is unchanged."
            : "Profile saved and submitted for verification.",
      );
    } catch (error) {
      toast.error(error.message || "Unable to save your profile.");
    } finally {
      setIsSaving(false);
    }
  }

  const status = profile?.status;

  return (
    <section className="site-container py-8 sm:py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Doctor profile</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.05em] text-ink">
              {profile ? "Edit your professional details" : "Your professional details"}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Provide your practice information and license document for
              administrator review.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {onCancel && (
              <button className="button-secondary" onClick={onCancel} type="button">
                Cancel
              </button>
            )}
            <div className="rounded-xl border border-line bg-white px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                Verification status
              </p>
              <p className="mt-1 text-sm font-bold capitalize text-ink">
                {isLoading ? "Loading..." : !status ? "Not submitted" : null}
                {status && (
                  <span
                    className={`ml-2 inline-flex rounded-full px-2.5 py-1 text-xs capitalize ${statusStyles[status]}`}
                  >
                    {status}
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>

        <form
          className="rounded-2xl border border-line bg-white p-5 shadow-[0_12px_36px_rgba(42,20,48,0.07)] sm:p-8"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-ink sm:col-span-2">
              Photo URL <span className="font-normal text-muted">(optional)</span>
              <input
                className="field-control mt-2"
                maxLength={2048}
                name="photoUrl"
                onChange={updateField}
                placeholder="https://example.com/your-photo.jpg"
                type="url"
                value={form.photoUrl}
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              Department
              <input
                className="field-control mt-2"
                maxLength={100}
                name="department"
                onChange={updateField}
                placeholder="e.g. Cardiology"
                required
                value={form.department}
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              Clinic <span className="font-normal text-muted">(optional)</span>
              <input
                className="field-control mt-2"
                maxLength={150}
                name="clinic"
                onChange={updateField}
                placeholder="Clinic or hospital"
                value={form.clinic}
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              Location
              <input
                className="field-control mt-2"
                maxLength={150}
                name="location"
                onChange={updateField}
                placeholder="City or area"
                required
                value={form.location}
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              Consultation fee (৳)
              <input
                className="field-control mt-2"
                min="0"
                name="fee"
                onChange={updateField}
                required
                step="1"
                type="number"
                value={form.fee}
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              Experience (years)
              <input
                className="field-control mt-2"
                max="80"
                min="0"
                name="experience"
                onChange={updateField}
                required
                step="0.5"
                type="number"
                value={form.experience}
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              Registration number
              <input
                className="field-control mt-2"
                maxLength={100}
                name="registrationNumber"
                onChange={updateField}
                required
                value={form.registrationNumber}
              />
            </label>
            <label className="block text-sm font-semibold text-ink sm:col-span-2">
              License document URL
              <input
                className="field-control mt-2"
                maxLength={2048}
                name="licenseDocumentUrl"
                onChange={updateField}
                placeholder="https://example.com/license.pdf"
                required
                type="url"
                value={form.licenseDocumentUrl}
              />
            </label>
            <label className="block text-sm font-semibold text-ink sm:col-span-2">
              Professional bio
              <textarea
                className="field-control mt-2 min-h-32 resize-y"
                maxLength={2000}
                name="bio"
                onChange={updateField}
                required
                value={form.bio}
              />
            </label>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <p className="max-w-xl text-xs leading-5 text-muted">
              {status === "approved"
                ? "Unchanged details keep your approval. Changes to profile details require review."
                : status === "suspended"
                  ? "Profile updates do not remove an administrator suspension."
                  : "New profiles and revised details are reviewed by an administrator."}
            </p>
            <button
              className="button-primary disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isLoading || isSaving}
              type="submit"
            >
              {isSaving
                ? "Saving..."
                : profile
                  ? "Save profile"
                  : "Submit profile"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
