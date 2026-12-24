"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Baby,
  Bone,
  Brain,
  HeartPulse,
  ScanFace,
  Stethoscope,
} from "lucide-react";
import { toast } from "sonner";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { departments } from "@/data/departments";
import { requestPublicApi } from "@/lib/server-api";

const icons = {
  Cardiology: HeartPulse,
  Neurology: Brain,
  Pediatrics: Baby,
  Dermatology: ScanFace,
  Orthopedics: Bone,
  "General Medicine": Stethoscope,
};

export function DepartmentDirectory() {
  const [counts, setCounts] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    requestPublicApi("/doctors/departments")
      .then((result) => {
        if (active) {
          setCounts(
            Object.fromEntries(
              result.departments.map(({ name, specialistCount }) => [
                name,
                specialistCount,
              ]),
            ),
          );
        }
      })
      .catch((error) => {
        if (active) {
          toast.error(error.message || "Unable to load department counts.");
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {departments.map((department) => {
        const Icon = icons[department.name];
        const count = counts[department.name] ?? 0;
        return (
          <Link
            className="group flex min-h-56 flex-col justify-between rounded-xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-plum/30 hover:shadow-[0_14px_38px_rgba(42,20,48,0.10)]"
            href={`/departments/${department.slug}`}
            key={department.slug}
          >
            <div className="flex items-start justify-between gap-4">
              <span
                className={`flex size-12 items-center justify-center rounded-xl ${department.color} ${department.foreground}`}
              >
                <Icon aria-hidden="true" size={23} />
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-plum"
                size={20}
              />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-[-0.04em] text-ink">
                {department.name}
              </h2>
              <p className="mt-2 text-sm text-muted">{department.description}</p>
              <p className="mt-4 text-xs font-semibold text-plum">
                {isLoading ? "Loading specialists..." : `${count} verified specialist${count === 1 ? "" : "s"}`}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function DepartmentSpecialists({ department }) {
  const [state, setState] = useState({ status: "loading", doctors: [] });

  useEffect(() => {
    let active = true;
    const query = new URLSearchParams({ department, limit: "12" });
    requestPublicApi(`/doctors?${query}`)
      .then((result) => {
        if (active) setState({ status: "ready", doctors: result.doctors });
      })
      .catch((error) => {
        if (!active) return;
        setState({ status: "error", doctors: [] });
        toast.error(error.message || "Unable to load department specialists.");
      });
    return () => {
      active = false;
    };
  }, [department]);

  if (state.status === "loading") {
    return (
      <p className="rounded-xl border border-dashed border-line bg-white p-6 text-sm text-muted">
        Loading verified specialists...
      </p>
    );
  }
  if (state.status === "error") {
    return (
      <p className="rounded-xl border border-dashed border-line bg-white p-6 text-sm text-muted">
        Specialists are temporarily unavailable.
      </p>
    );
  }
  if (!state.doctors.length) {
    return (
      <p className="rounded-xl border border-line bg-lilac-soft p-6 text-sm text-muted">
        No verified specialists are currently listed for this department.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {state.doctors.map((doctor) => (
        <DoctorCard doctor={doctor} key={doctor.id} />
      ))}
    </div>
  );
}
