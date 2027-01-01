import Link from "next/link";
import { requireRole } from "@/lib/guard";

export default async function DashboardLayout({ children }) {
  const { user } = await requireRole();
  const links = [["Overview", "/dashboard"], ["Profile", "/dashboard/profile"]];
  if (user.role === "tenant")
    links.push(["My Bookings", "/dashboard/tenant/bookings"], ["Favorites", "/dashboard/tenant/favorites"]);

  if (user.role === "admin")
  links.push(["Users", "/dashboard/admin/users"], ["Properties", "/dashboard/admin/properties"],
    ["Bookings", "/dashboard/admin/bookings"], ["Transactions", "/dashboard/admin/transactions"]);

  return (
    <div className="grid gap-6 p-4 md:grid-cols-[220px_1fr]">
            <aside className="flex flex-row flex-wrap gap-2 bg-[#101c24] p-4 text-white md:min-h-[70vh] md:flex-col">
        {links.map(([name, href]) => (
          <Link
            key={href}
            href={href}
            className="rounded-md px-3 py-2 text-left text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9975b]"
          >
            {name}
          </Link>
        ))}
      </aside>
      <section className="min-w-0">{children}</section>
    </div>
  );
}
