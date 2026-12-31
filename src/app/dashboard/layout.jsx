import { requireRole } from "@/lib/guard";

export default async function DashboardLayout({ children }) {
  await requireRole();
  return <div className="mx-auto max-w-6xl p-4">{children}</div>;
}
