"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Filter, Search, SlidersHorizontal } from "lucide-react";
import { doctors } from "@/data/doctors";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { DemoNotice } from "@/components/shared/DemoNotice";

export function DoctorCatalog() {
  const searchParams = useSearchParams();
  const [keyword, setKeyword] = useState("");
  const [specialty, setSpecialty] = useState(
    () => searchParams.get("specialty") ?? "",
  );
  const [city, setCity] = useState(() => searchParams.get("city") ?? "");
  const [minimumFee, setMinimumFee] = useState("");
  const [maximumFee, setMaximumFee] = useState("");

  const specialties = useMemo(
    () => [...new Set(doctors.map((doctor) => doctor.specialty))].sort(),
    [],
  );
  const filteredDoctors = useMemo(() => {
    const query = keyword.trim().toLocaleLowerCase();
    const location = city.trim().toLocaleLowerCase();
    const minimum = minimumFee === "" ? null : Number(minimumFee);
    const maximum = maximumFee === "" ? null : Number(maximumFee);

    return doctors.filter((doctor) => {
      const matchesKeyword =
        !query ||
        `${doctor.name} ${doctor.specialty} ${doctor.city}`
          .toLocaleLowerCase()
          .includes(query);
      const matchesSpecialty =
        !specialty ||
        doctor.specialty.toLocaleLowerCase() === specialty.toLocaleLowerCase();
      const matchesCity =
        !location || doctor.city.toLocaleLowerCase().includes(location);
      const matchesMinimum = minimum === null || doctor.fee >= minimum;
      const matchesMaximum = maximum === null || doctor.fee <= maximum;

      return (
        matchesKeyword &&
        matchesSpecialty &&
        matchesCity &&
        matchesMinimum &&
        matchesMaximum
      );
    });
  }, [city, keyword, maximumFee, minimumFee, specialty]);

  function resetFilters() {
    setKeyword("");
    setSpecialty("");
    setCity("");
    setMinimumFee("");
    setMaximumFee("");
  }

  return (
    <div className="site-container py-8 sm:py-10">
      <DemoNotice>
        Specialist profiles, ratings, availability, and consultation fees are
        sample data for this UI preview.
      </DemoNotice>
      <div className="mt-6 grid items-start gap-7 lg:grid-cols-[270px_1fr]">
        <aside className="rounded-xl border border-line bg-white p-5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal aria-hidden="true" className="text-plum" size={18} />
            <h2 className="font-bold text-ink">Filter specialists</h2>
          </div>
          <div className="mt-5 space-y-4">
            <label className="block text-sm font-semibold text-ink">
              Search
              <span className="relative mt-2 block">
                <Search
                  aria-hidden="true"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  size={17}
                />
                <input
                  className="field-control pl-10"
                  onChange={(event) => setKeyword(event.target.value)}
                  placeholder="Name, city, specialty"
                  value={keyword}
                />
              </span>
            </label>
            <label className="block text-sm font-semibold text-ink">
              Department
              <select
                className="field-control mt-2"
                onChange={(event) => setSpecialty(event.target.value)}
                value={specialty}
              >
                <option value="">All departments</option>
                {specialties.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-semibold text-ink">
              City
              <input
                className="field-control mt-2"
                onChange={(event) => setCity(event.target.value)}
                placeholder="e.g. Dhaka"
                value={city}
              />
            </label>
            <fieldset>
              <legend className="text-sm font-semibold text-ink">
                Consultation fee (৳)
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <label className="sr-only" htmlFor="minimum-fee">
                  Minimum fee
                </label>
                <input
                  className="field-control"
                  id="minimum-fee"
                  min="0"
                  onChange={(event) => setMinimumFee(event.target.value)}
                  placeholder="Min"
                  type="number"
                  value={minimumFee}
                />
                <label className="sr-only" htmlFor="maximum-fee">
                  Maximum fee
                </label>
                <input
                  className="field-control"
                  id="maximum-fee"
                  min="0"
                  onChange={(event) => setMaximumFee(event.target.value)}
                  placeholder="Max"
                  type="number"
                  value={maximumFee}
                />
              </div>
            </fieldset>
            <button
              className="button-secondary w-full"
              onClick={resetFilters}
              type="button"
            >
              <Filter aria-hidden="true" size={16} />
              Clear filters
            </button>
          </div>
        </aside>

        <section aria-live="polite">
          <p className="mb-4 text-sm text-muted">
            {filteredDoctors.length} specialist
            {filteredDoctors.length === 1 ? "" : "s"} found
          </p>
          {filteredDoctors.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredDoctors.map((doctor) => (
                <DoctorCard doctor={doctor} key={doctor.id} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-line bg-lilac-soft px-6 py-12 text-center">
              <h2 className="font-bold text-ink">No matching specialists</h2>
              <p className="mt-2 text-sm text-muted">
                Try another department, city, or consultation fee range.
              </p>
              <button
                className="button-primary mt-5"
                onClick={resetFilters}
                type="button"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
