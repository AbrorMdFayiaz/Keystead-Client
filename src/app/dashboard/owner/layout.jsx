import { requireRole } from "@/lib/guard";

export default async function OwnerLayout({ children }) {
  await requireRole("owner");

  if (user.role === "owner")
  links.push(["Analytics", "/dashboard/owner"], ["Add Property", "/dashboard/owner/add-property"],
    ["My Properties", "/dashboard/owner/properties"], ["Requests", "/dashboard/owner/requests"]);

  return children;
}
