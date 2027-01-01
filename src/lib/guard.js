import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth, connectDB } from "./auth";

export async function requireRole(...roles) {
  // first line inside requireRole()
  await connectDB();
  
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  if (roles.length && !roles.includes(session.user.role)) redirect("/dashboard");
  return session;
}
