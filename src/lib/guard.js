import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export async function requireRole(...roles) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  if (roles.length && !roles.includes(session.user.role)) redirect("/dashboard");
  return session;
}
