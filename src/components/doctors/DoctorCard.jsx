import Link from "next/link";
import Image from "next/image";
import { BadgeCheck, MapPin, Star } from "lucide-react";
import { formatBDT } from "@/lib/formatters";

export function DoctorCard({ doctor }) {
  const name = doctor.operatorName || doctor.name || "CareSync doctor";
  const initials =
    doctor.initials ||
    name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  const department = doctor.department || doctor.specialty || "Specialist";
  const location = doctor.location || doctor.city || "Location not listed";
  const rating = Number(doctor.averageRating ?? doctor.rating ?? 0);
  const reviewCount = Number(doctor.reviewCount ?? 0);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border-2 border-line bg-white transition-shadow hover:shadow-[0_14px_38px_rgba(42,20,48,0.12)]">
      <div
        className={`flex h-[120px] items-center justify-center bg-gradient-to-br ${doctor.accent || "from-lilac to-[#e8c8e3]"}`}
      >
        {doctor.photoUrl ? (
          <Image
            alt=""
            className="size-[76px] rounded-full border-4 border-white object-cover shadow-sm"
            height={76}
            src={doctor.photoUrl}
            unoptimized
            width={76}
          />
        ) : (
          <div className="flex size-[76px] items-center justify-center rounded-full border-4 border-white bg-white text-xl font-extrabold text-ink shadow-sm">
            {initials}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold tracking-[-0.035em] text-ink">
            {name}
          </h3>
          {doctor.verified && (
            <BadgeCheck
              aria-label="Verified specialist"
              className="shrink-0 text-plum"
              size={19}
            />
          )}
        </div>
        <p className="text-sm font-semibold text-plum">{department}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          <span className="inline-flex items-center gap-1">
            <Star aria-hidden="true" className="fill-gold text-gold" size={15} />
            {rating ? rating.toFixed(1) : "New"}
            {reviewCount > 0 && <span className="text-xs">({reviewCount})</span>}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin aria-hidden="true" size={14} />
            {location}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted">
          {Number(doctor.experience || 0)} years of experience
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div>
            <p className="text-xs text-muted">Consultation</p>
            <p className="font-extrabold text-ink">{formatBDT(doctor.fee)}</p>
          </div>
          <Link
            className="button-primary !px-4 !text-sm"
            href={`/book/${encodeURIComponent(doctor.id)}`}
          >
            Book visit
          </Link>
        </div>
      </div>
    </article>
  );
}
