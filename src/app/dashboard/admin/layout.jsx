import { requireRole } from "@/lib/guard";

export default async function AdminLayout({ children }) {
  await requireRole("admin");
  return children;
}
