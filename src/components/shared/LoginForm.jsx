"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { getSafeRedirect } from "@/lib/auth-policy.mjs";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const redirectTo = getSafeRedirect(
      new URLSearchParams(window.location.search).get("redirect"),
    );
    setIsSubmitting(true);

    try {
      const { data, error } = await authClient.signIn.email({
        email: formData.get("email"),
        password: formData.get("password"),
      });

      if (error) {
        toast.error(error.message || "Unable to log in. Please try again.");
        return;
      }

      const role = data?.user?.role || "patient";
      toast.success("You're logged in to CareSync.");
      router.push(redirectTo || `/dashboard/${role}`);
      router.refresh();
    } catch {
      toast.error("Unable to reach CareSync. Check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    setIsSubmitting(true);
    const redirectTo = getSafeRedirect(
      new URLSearchParams(window.location.search).get("redirect"),
    );

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}${redirectTo || "/dashboard/patient"}`,
        errorCallbackURL: "/login",
      });

      if (error) {
        toast.error(error.message || "Google sign-in could not be started.");
      }
    } catch {
      toast.error("Unable to reach CareSync. Check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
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
              className="auth-icon-input field-control"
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
              className="auth-icon-input auth-password-input field-control"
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
        <button
          className="button-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Logging in..." : "Log in"}
        </button>
      </form>
      <div className="my-5 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>
      <button
        className="button-secondary w-full disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSubmitting}
        onClick={handleGoogleSignIn}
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
