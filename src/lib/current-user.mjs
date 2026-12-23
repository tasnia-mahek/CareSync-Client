import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth.mjs";

const roles = new Set(["patient", "operator", "admin"]);

export async function requireCurrentUser(requiredRole) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/login");
  }

  const role = roles.has(session.user.role) ? session.user.role : "patient";

  if (requiredRole && role !== requiredRole) {
    redirect(`/dashboard/${role}`);
  }

  return { ...session.user, role };
}
