"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { toast } from "sonner";
import { DemoNotice } from "@/components/shared/DemoNotice";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    toast.info(
      "Authentication is not connected in this preview. No sign-in was attempted.",
    );
  }

  function showGoogleNotice() {
    toast.info("Google sign-in is not connected in this preview.");
  }

  return (
    <>
      <DemoNotice>
        UI preview only. No account is created, accessed, or authenticated.
      </DemoNotice>
      <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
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
          Password
          <span className="relative mt-2 block">
            <LockKeyhole
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              size={17}
            />
            <input
              autoComplete="current-password"
              className="field-control pr-11 pl-10"
              maxLength={128}
              name="password"
              placeholder="Enter your password"
              required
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
        </label>
        <div className="text-right">
          <Link
            className="text-xs font-semibold text-plum hover:text-ink"
            href="/contact"
          >
            Need help?
          </Link>
        </div>
        <button className="button-primary w-full" type="submit">
          Log in
        </button>
      </form>
      <div className="my-5 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>
      <button
        className="button-secondary w-full"
        onClick={showGoogleNotice}
        type="button"
      >
        <span aria-hidden="true" className="font-extrabold text-plum">
          G
        </span>
        Continue with Google
      </button>
    </>
  );
}
