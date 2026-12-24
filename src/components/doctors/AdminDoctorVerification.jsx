"use client";

import { useEffect, useState } from "react";
import { ExternalLink, MapPin, Stethoscope } from "lucide-react";
import { toast } from "sonner";
import { requestServerApi } from "@/lib/server-api";

const statusOptions = ["all", "pending", "approved", "rejected", "suspended"];
const statusStyles = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-800",
  suspended: "bg-slate-200 text-slate-800",
};

const actionsByStatus = {
  pending: [
    { action: "approve", label: "Approve", className: "button-primary" },
    { action: "reject", label: "Reject", className: "button-secondary" },
  ],
  approved: [
    { action: "suspend", label: "Suspend", className: "button-secondary" },
  ],
  rejected: [
    { action: "approve", label: "Approve", className: "button-primary" },
  ],
  suspended: [
    { action: "reactivate", label: "Reactivate", className: "button-primary" },
  ],
};

const actionMessages = {
  approve: "Profile approved.",
  reject: "Profile rejected.",
  suspend: "Profile suspended.",
  reactivate: "Profile reactivated.",
};

export function AdminDoctorVerification() {
  const [status, setStatus] = useState("pending");
  const [profiles, setProfiles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    let active = true;

    requestServerApi(
      `/admin/doctors?status=${encodeURIComponent(status)}`,
    )
      .then(({ profiles: results }) => {
        if (active) {
          setProfiles(results);
        }
      })
      .catch((error) => {
        if (active) {
          toast.error(error.message || "Unable to load doctor profiles.");
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [status]);

  async function updateStatus(profile, action) {
    setUpdatingId(profile.id);

    try {
      const result = await requestServerApi(
        `/admin/doctors/${encodeURIComponent(profile.id)}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({ action }),
        },
      );

      setProfiles((current) =>
        status !== "all" && result.profile.status !== status
          ? current.filter((item) => item.id !== profile.id)
          : current.map((item) =>
              item.id === profile.id ? result.profile : item,
            ),
      );
      toast.success(actionMessages[action]);
    } catch (error) {
      toast.error(error.message || "Unable to update profile status.");
    } finally {
      setUpdatingId(null);
    }
  }

  async function toggleVerification(profile) {
    setUpdatingId(profile.id);
    try {
      const result = await requestServerApi(
        `/admin/doctors/${encodeURIComponent(profile.id)}/verification`,
        {
          method: "PATCH",
          body: JSON.stringify({ verified: !profile.verified }),
        },
      );
      setProfiles((current) =>
        current.map((item) =>
          item.id === profile.id ? result.profile : item,
        ),
      );
      toast.success(
        result.profile.verified
          ? "Verification badge enabled."
          : "Verification badge removed.",
      );
    } catch (error) {
      toast.error(error.message || "Unable to update verification badge.");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <section className="site-container py-8 sm:py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">CareSync administration</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.05em] text-ink">
            Doctor verification
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Review professional details and license documents before approving
            a doctor profile.
          </p>
        </div>
        <label className="block text-sm font-semibold text-ink">
          Verification status
          <select
            className="field-control mt-2 min-w-44"
            onChange={(event) => {
              setIsLoading(true);
              setStatus(event.target.value);
            }}
            value={status}
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option === "all" ? "All statuses" : option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div aria-live="polite">
        {isLoading ? (
          <p className="rounded-xl border border-line bg-white p-6 text-sm text-muted">
            Loading doctor profiles...
          </p>
        ) : profiles.length ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {profiles.map((profile) => (
              <article
                className="rounded-2xl border border-line bg-white p-5 shadow-[0_12px_36px_rgba(42,20,48,0.06)] sm:p-6"
                key={profile.id}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-12 items-center justify-center rounded-full bg-lilac text-plum">
                      <Stethoscope aria-hidden="true" size={21} />
                    </span>
                    <div>
                      <h2 className="font-bold text-ink">
                        {profile.operatorName || "CareSync doctor"}
                      </h2>
                      <p className="text-sm text-muted">
                        {profile.department}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${statusStyles[profile.status]}`}
                  >
                    {profile.status}
                  </span>
                </div>

                <dl className="mt-5 grid gap-x-5 gap-y-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold text-muted">Clinic</dt>
                    <dd className="mt-1 font-semibold text-ink">
                      {profile.clinic || "Independent practice"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-muted">Location</dt>
                    <dd className="mt-1 inline-flex items-center gap-1 font-semibold text-ink">
                      <MapPin aria-hidden="true" size={14} />
                      {profile.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-muted">
                      Registration number
                    </dt>
                    <dd className="mt-1 break-all font-semibold text-ink">
                      {profile.registrationNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-muted">
                      Experience
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">
                      {profile.experience} years
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-muted">
                      Consultation fee
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">
                      ৳{Number(profile.fee).toLocaleString()}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-muted">
                  {profile.bio}
                </p>
                <p className="mt-3 text-xs font-semibold text-muted">
                  Verification badge: {profile.verified ? "Enabled" : "Disabled"}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <a
                    className="inline-flex items-center gap-2 text-sm font-bold text-plum hover:text-ink"
                    href={profile.licenseDocumentUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    View license document
                    <ExternalLink aria-hidden="true" size={15} />
                  </a>
                  <div className="flex flex-wrap gap-2">
                    {profile.status === "approved" && (
                      <button
                        className="button-secondary !min-h-10 !px-4 !text-sm disabled:cursor-not-allowed disabled:opacity-60"
                        disabled={updatingId === profile.id}
                        onClick={() => toggleVerification(profile)}
                        type="button"
                      >
                        {profile.verified ? "Remove badge" : "Enable badge"}
                      </button>
                    )}
                    {(actionsByStatus[profile.status] || []).map(
                      ({ action, label, className }) => (
                        <button
                          className={`${className} !min-h-10 !px-4 !text-sm disabled:cursor-not-allowed disabled:opacity-60`}
                          disabled={updatingId === profile.id}
                          key={action}
                          onClick={() => updateStatus(profile, action)}
                          type="button"
                        >
                          {updatingId === profile.id
                            ? "Saving..."
                            : label}
                        </button>
                      ),
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-line bg-white px-6 py-12 text-center">
            <h2 className="font-bold text-ink">No profiles for this status</h2>
            <p className="mt-2 text-sm text-muted">
              Doctor profiles will appear here when submitted.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
