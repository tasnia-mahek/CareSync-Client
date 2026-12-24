import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth.mjs";

const roles = new Set(["patient", "operator", "admin"]);

export async function requireCurrentUser(requiredRole, redirectTo) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    const internalRedirect =
      typeof redirectTo === "string" &&
      redirectTo.startsWith("/") &&
      !redirectTo.startsWith("//")
        ? `?redirect=${encodeURIComponent(redirectTo)}`
        : "";
    redirect(`/login${internalRedirect}`);
  }

  const role = roles.has(session.user.role) ? session.user.role : "patient";

  if (requiredRole && role !== requiredRole) {
    redirect(`/dashboard/${role}`);
  }

  return { ...session.user, role };
}
