// import SidebarLinks from "@/components/dashboard/SidebarLinks";
import SidebarLinks from "@/components/dashboard/SidebarLinks";
import { requireRole } from "@/lib/guard";



export default async function DashboardLayout({ children }) {
  const { user } = await requireRole();
  const links = [["Overview", "/dashboard"], ["Profile", "/dashboard/profile"]];
  if (user.role === "tenant" || user.role === "owner")
    links.push(["My Bookings", "/dashboard/tenant/bookings"], ["Favorites", "/dashboard/tenant/favorites"]);

  if (user.role === "admin") {
  links.push(["Users", "/dashboard/admin/users"],        ["Properties", "/dashboard/admin/properties"],
    ["Bookings", "/dashboard/admin/bookings"], ["Transactions", "/dashboard/admin/transactions"],
    ["Owner Requests", "/dashboard/admin/owner-requests"]);
  }

  if (user.role === "owner")
  links.push(
    ["Analytics", "/dashboard/owner"],
    ["Add Property", "/dashboard/owner/add-property"],
    ["My Properties", "/dashboard/owner/properties"],
    ["Requests", "/dashboard/owner/requests"]
  );

  return (
    <div className="grid gap-6 p-4 md:grid-cols-[220px_1fr]">
      <aside className="flex flex-row flex-wrap gap-2 bg-[#101c24] p-4 text-white md:min-h-[70vh] md:flex-col">
        <SidebarLinks links={links} />
      </aside>

      <section className="min-w-0">{children}</section>
    </div>
  );
}
