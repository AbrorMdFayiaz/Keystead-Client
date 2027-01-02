import { requireRole } from "@/lib/guard";

export default async function TenantLayout({ children }) {
  await requireRole("tenant", "owner");
  return children;
}
