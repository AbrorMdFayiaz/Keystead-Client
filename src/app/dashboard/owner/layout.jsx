import { requireRole } from "@/lib/guard";

export default async function OwnerLayout({ children }) {
  await requireRole("owner");
  return children;
}