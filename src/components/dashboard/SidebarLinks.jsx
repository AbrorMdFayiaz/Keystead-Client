"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SidebarLinks({ links }) {
  const pathname = usePathname();

  return links.map(([name, href]) => {
const active =
  href === "/dashboard" || href === "/dashboard/owner"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);

    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={`rounded-md border-l-2 px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9975b] ${
          active
            ? "border-[#b9975b] bg-white/10 text-white"
            : "border-transparent text-white/80 hover:bg-white/10 hover:text-white"
        }`}
      >
        {name}
      </Link>
    );
  });
}
