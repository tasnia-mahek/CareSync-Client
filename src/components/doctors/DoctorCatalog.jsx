"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Filter, Search, SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import { departments } from "@/data/departments";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { requestPublicApi } from "@/lib/server-api";

const pageSize = 12;

export function DoctorCatalog() {
  const searchParams = useSearchParams();
  const [keyword, setKeyword] = useState("");
  const [specialty, setSpecialty] = useState(
    () => searchParams.get("department") ?? searchParams.get("specialty") ?? "",
  );
  const [city, setCity] = useState(() => searchParams.get("city") ?? "");
  const [minimumFee, setMinimumFee] = useState("");
  const [maximumFee, setMaximumFee] = useState("");
  const [sort, setSort] = useState("rating");
  const [page, setPage] = useState(0);
  const [doctors, setDoctors] = useState([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const specialties = useMemo(() => departments.map(({ name }) => name), []);

  useEffect(() => {
    let active = true;
    const query = new URLSearchParams({
      skip: String(page * pageSize),
      limit: String(pageSize),
      sort,
    });
    if (keyword.trim()) query.set("q", keyword.trim());
    if (specialty) query.set("department", specialty);
    if (city.trim()) query.set("location", city.trim());
    if (minimumFee !== "") query.set("minFee", minimumFee);
    if (maximumFee !== "") query.set("maxFee", maximumFee);

    requestPublicApi(`/doctors?${query}`)
      .then((result) => {
        if (!active) return;
        setDoctors(result.doctors);
        setTotal(result.total);
      })
      .catch((error) => {
        if (active) {
          setDoctors([]);
          setTotal(0);
          toast.error(error.message || "Unable to search doctors.");
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [city, keyword, maximumFee, minimumFee, page, sort, specialty]);

  function resetFilters() {
    setIsLoading(true);
    setKeyword("");
    setSpecialty("");
    setCity("");
    setMinimumFee("");
    setMaximumFee("");
    setPage(0);
  }

  function updateFilter(setter, value) {
    setIsLoading(true);
    setter(value);
    setPage(0);
  }

  return (
    <div className="site-container py-8 sm:py-10">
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
                  className="icon-input field-control"
                  onChange={(event) => updateFilter(setKeyword, event.target.value)}
                  placeholder="Name, city, specialty"
                  value={keyword}
                />
              </span>
            </label>
            <label className="block text-sm font-semibold text-ink">
              Department
              <select
                className="field-control mt-2"
                onChange={(event) =>
                  updateFilter(setSpecialty, event.target.value)
                }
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
                onChange={(event) => updateFilter(setCity, event.target.value)}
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
                  onChange={(event) =>
                    updateFilter(setMinimumFee, event.target.value)
                  }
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
                  onChange={(event) =>
                    updateFilter(setMaximumFee, event.target.value)
                  }
                  placeholder="Max"
                  type="number"
                  value={maximumFee}
                />
              </div>
            </fieldset>
            <label className="block text-sm font-semibold text-ink">
              Sort by
              <select
                className="field-control mt-2"
                onChange={(event) => updateFilter(setSort, event.target.value)}
                value={sort}
              >
                <option value="rating">Top rated</option>
                <option value="fee_asc">Fee: low to high</option>
                <option value="fee_desc">Fee: high to low</option>
                <option value="experience">Experience</option>
                <option value="name">Name</option>
              </select>
            </label>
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
            {total} specialist{total === 1 ? "" : "s"} found
          </p>
          {isLoading ? (
            <div className="rounded-xl border border-line bg-white p-8 text-center text-sm text-muted">
              Loading verified doctors...
            </div>
          ) : doctors.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {doctors.map((doctor) => (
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
          {!isLoading && total > pageSize && (
            <nav
              aria-label="Doctor search pages"
              className="mt-6 flex items-center justify-between gap-4"
            >
              <button
                className="button-secondary !min-h-10 !px-4 !text-sm disabled:opacity-50"
                disabled={page === 0}
                onClick={() => {
                  setIsLoading(true);
                  setPage((current) => current - 1);
                }}
                type="button"
              >
                Previous
              </button>
              <span className="text-sm text-muted">
                Page {page + 1} of {Math.ceil(total / pageSize)}
              </span>
              <button
                className="button-secondary !min-h-10 !px-4 !text-sm disabled:opacity-50"
                disabled={(page + 1) * pageSize >= total}
                onClick={() => {
                  setIsLoading(true);
                  setPage((current) => current + 1);
                }}
                type="button"
              >
                Next
              </button>
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}
