"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { getSafeRedirect } from "@/lib/auth-policy.mjs";

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const role = formData.get("role");
    const image = formData.get("imageUrl");
    const redirectTo = getSafeRedirect(
      new URLSearchParams(window.location.search).get("redirect"),
    );
    setIsSubmitting(true);

    try {
      const { error } = await authClient.signUp.email({
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
        image: image || undefined,
        role,
      });

      if (error) {
        toast.error(error.message || "Unable to create your account.");
        return;
      }

      toast.success("Your CareSync account has been created.");
      router.push(
        role === "patient" && redirectTo ? redirectTo : `/dashboard/${role}`,
      );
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
        errorCallbackURL: "/register",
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
        Full name
        <span className="relative mt-2 block">
          <UserRound
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            size={17}
          />
          <input
            autoComplete="name"
            className="auth-icon-input field-control"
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
        I am joining as
        <select
          className="field-control mt-2"
          defaultValue="patient"
          name="role"
        >
          <option value="patient">Patient</option>
          <option value="operator">Doctor / clinic</option>
        </select>
      </label>
      <label className="block text-sm font-semibold text-ink">
        Profile image URL{" "}
        <span className="font-normal text-muted">(optional)</span>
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
            className="auth-icon-input auth-password-input field-control"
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
      <button
        className="button-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Creating account..." : "Create account"}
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
      <p className="mt-3 text-center text-xs leading-5 text-muted">
        Google sign-ups create patient accounts.
      </p>
    </>
  );
}
