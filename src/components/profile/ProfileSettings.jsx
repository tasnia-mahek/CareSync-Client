"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Camera, UserRound } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { requestServerApi, uploadServerImage } from "@/lib/server-api";

const initialForm = {
  name: "",
  phone: "",
  bio: "",
  image: "",
  address: "",
  city: "",
  postcode: "",
};

export function ProfileSettings({ currentUser }) {
  const [form, setForm] = useState(initialForm);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let active = true;
    requestServerApi("/profile/me")
      .then(({ profile }) => {
        if (!active) return;
        setForm({
          name: profile.name || "",
          phone: profile.phone || "",
          bio: profile.bio || "",
          image: profile.image || "",
          address: profile.address || "",
          city: profile.city || "",
          postcode: profile.postcode || "",
        });
      })
      .catch((error) => {
        if (active) toast.error(error.message || "Unable to load your profile.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  function changeField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function uploadAvatar(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.error("Choose a JPEG, PNG, or WebP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Choose an image no larger than 5 MB.");
      return;
    }

    setIsUploading(true);
    try {
      const image = await uploadServerImage(file);
      setForm((current) => ({ ...current, image }));
      setImageFailed(false);
      toast.success("Avatar uploaded. Save your profile to apply it.");
    } catch (error) {
      toast.error(error.message || "Unable to upload your avatar.");
    } finally {
      setIsUploading(false);
    }
  }

  async function saveProfile(event) {
    event.preventDefault();
    setIsSaving(true);
    try {
      const { error } = await authClient.updateUser({
        name: form.name.trim(),
        phone: form.phone.trim(),
        bio: form.bio.trim(),
        image: form.image.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        postcode: form.postcode.trim(),
      });
      if (error) {
        toast.error(error.message || "Unable to save your profile.");
        return;
      }
      toast.success("Profile updated.");
    } catch {
      toast.error("Unable to reach CareSync. Check your connection and try again.");
    } finally {
      setIsSaving(false);
    }
  }

  const initials = form.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <section className="site-container py-8 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">Account settings</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.05em] text-ink">
          Your profile
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Update the details people use to recognize and contact you.
        </p>

        <form
          className="mt-6 rounded-2xl border border-line bg-white p-5 shadow-[0_12px_36px_rgba(42,20,48,0.07)] sm:p-8"
          onSubmit={saveProfile}
        >
          <div className="mb-6 flex flex-wrap items-center gap-4">
            {form.image && !imageFailed ? (
              <Image
                alt=""
                className="size-20 rounded-full object-cover"
                height={80}
                onError={() => setImageFailed(true)}
                src={form.image}
                unoptimized
                width={80}
              />
            ) : (
              <span className="flex size-20 items-center justify-center rounded-full bg-plum text-xl font-bold text-white">
                {initials || <UserRound aria-hidden="true" size={25} />}
              </span>
            )}
            <div>
              <label className="button-secondary inline-flex cursor-pointer items-center gap-2 !min-h-10 !px-4 !text-sm">
                <Camera aria-hidden="true" size={16} />
                {isUploading ? "Uploading..." : "Upload avatar"}
                <input
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  disabled={isUploading}
                  onChange={uploadAvatar}
                  type="file"
                />
              </label>
              <p className="mt-2 text-xs text-muted">JPEG, PNG, or WebP · 5 MB max</p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-ink">
              Full name
              <input
                autoComplete="name"
                className="field-control mt-2"
                maxLength={100}
                name="name"
                onChange={changeField}
                required
                value={form.name}
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              Email
              <input
                className="field-control mt-2 bg-lilac-soft"
                readOnly
                value={currentUser.email}
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              Phone
              <input
                autoComplete="tel"
                className="field-control mt-2"
                maxLength={25}
                name="phone"
                onChange={changeField}
                pattern="[+()0-9 .-]{7,25}"
                placeholder="+880 1XXX-XXXXXX"
                value={form.phone}
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              Account role
              <input
                className="field-control mt-2 bg-lilac-soft capitalize"
                readOnly
                value={currentUser.role}
              />
            </label>
            <label className="block text-sm font-semibold text-ink sm:col-span-2">
              Billing address
              <input
                autoComplete="street-address"
                className="field-control mt-2"
                maxLength={50}
                name="address"
                onChange={changeField}
                placeholder="Street address"
                value={form.address}
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              City
              <input
                autoComplete="address-level2"
                className="field-control mt-2"
                maxLength={50}
                name="city"
                onChange={changeField}
                value={form.city}
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              Postal code
              <input
                autoComplete="postal-code"
                className="field-control mt-2"
                maxLength={30}
                name="postcode"
                onChange={changeField}
                value={form.postcode}
              />
            </label>
            <label className="block text-sm font-semibold text-ink sm:col-span-2">
              Bio
              <textarea
                className="field-control mt-2 min-h-32 resize-y"
                maxLength={2000}
                name="bio"
                onChange={changeField}
                placeholder="Share a short introduction."
                value={form.bio}
              />
            </label>
          </div>

          <div className="mt-6 flex justify-end border-t border-line pt-5">
            <button
              className="button-primary disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isLoading || isSaving || isUploading}
              type="submit"
            >
              {isSaving ? "Saving..." : "Save profile"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
