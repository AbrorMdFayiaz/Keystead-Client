import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import SearchBar from "@/components/SearchBar";
import { getJSON } from "@/lib/properties";

export default async function PropertiesPage({ searchParams }) {
  const params = await searchParams;
  const query = new URLSearchParams(params);
  const { items, page, totalPages } = await getJSON(
    `/api/properties?${query}`,
    { items: [], page: 1, totalPages: 1 }
  );

  const pageLink = (n) => {
    const next = new URLSearchParams(query);
    next.set("page", n);
    return `/properties?${next}`;
  };

  return (
    <div className="mx-auto max-w-6xl p-4">
      <h1 className="my-8 text-4xl">All Properties</h1>
      <SearchBar key={query.toString()} values={params} />
      {items.length === 0 && <p className="mt-8">No homes found.</p>}
      <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => <PropertyCard key={p._id} property={p} />)}
      </div>
      <div className="join mt-8">
        {Array.from({ length: totalPages }, (_, i) => (
          <Link key={i} href={pageLink(i + 1)}
            className={`btn join-item ${page === i + 1 ? "btn-brass" : ""}`}>
            {i + 1}
          </Link>
        ))}
      </div>
    </div>
  );
}