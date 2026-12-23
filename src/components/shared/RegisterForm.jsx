"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { toast } from "sonner";
import { DemoNotice } from "@/components/shared/DemoNotice";

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    toast.info(
      "Registration is not connected in this preview. No account was created.",
    );
  }

  return (
    <>
      <DemoNotice>
        UI preview only. Registration, role assignment, and profile creation are
        not connected.
      </DemoNotice>
      <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
        <label className="block text-sm font-semibold text-ink">
          Full name
          <span className="relative mt-2 block">
            <UserRound
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              size={17}
            />
            <input
              autoComplete="name"
              className="field-control pl-10"
              maxLength={100}
              name="name"
              placeholder="Your full name"
              required
            />
          </span>
        </label>
        <label className="block text-sm font-semibold text-ink">
          Email address
          <span className="relative mt-2 block">
            <Mail
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              size={17}
            />
            <input
              autoComplete="email"
              className="field-control pl-10"
              maxLength={254}
              name="email"
              placeholder="you@example.com"
              required
              type="email"
            />
          </span>
        </label>
        <label className="block text-sm font-semibold text-ink">
          I am joining as
          <select
            className="field-control mt-2"
            defaultValue="patient"
            name="role"
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor / specialist</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-ink">
          Profile image URL <span className="font-normal text-muted">(optional)</span>
          <input
            className="field-control mt-2"
            maxLength={2048}
            name="imageUrl"
            placeholder="https://example.com/photo.jpg"
            type="url"
          />
        </label>
        <label className="block text-sm font-semibold text-ink">
          Password
          <span className="relative mt-2 block">
            <LockKeyhole
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              size={17}
            />
            <input
              autoComplete="new-password"
              className="field-control pr-11 pl-10"
              maxLength={128}
              minLength={6}
              name="password"
              pattern="(?=.*[a-z])(?=.*[A-Z]).{6,}"
              placeholder="At least 6 characters"
              required
              title="Use at least 6 characters, including one uppercase and one lowercase letter."
              type={showPassword ? "text" : "password"}
            />
            <button
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-md text-muted hover:bg-lilac"
              onClick={() => setShowPassword((visible) => !visible)}
              type="button"
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </span>
          <span className="mt-1 block text-xs font-normal text-muted">
            Include at least one uppercase and one lowercase letter.
          </span>
        </label>
        <button className="button-primary w-full" type="submit">
          Create account
        </button>
      </form>
    </>
  );
}
