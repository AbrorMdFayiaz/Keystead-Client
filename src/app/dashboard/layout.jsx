import Link from "next/link";
import { requireRole } from "@/lib/guard";

export default async function DashboardLayout({ children }) {
  const { user } = await requireRole();
  const links = [["Overview", "/dashboard"], ["Profile", "/dashboard/profile"]];
  if (user.role === "tenant")
    links.push(["My Bookings", "/dashboard/tenant/bookings"], ["Favorites", "/dashboard/tenant/favorites"]);

  return (
    <div className="grid gap-6 p-4 md:grid-cols-[220px_1fr]">
      <aside className="flex flex-row flex-wrap gap-2 bg-[#101c24] p-4 text-white md:min-h-[70vh] md:flex-col">
        {links.map(([name, href]) => <Link key={href} href={href} className="btn btn-ghost justify-start">{name}</Link>)}
      </aside>
      <section className="min-w-0">{children}</section>
    </div>
  );
}
