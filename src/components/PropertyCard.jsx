import Link from "next/link";

export default function PropertyCard({ property: p }) {
  return (
    <article className="group card h-full overflow-hidden border border-slate-200 bg-white">
      <div className="h-56 overflow-hidden bg-gradient-to-b from-[#27405f] to-[#e59a6c]">
        {p.images?.[0] && (
          <img src={p.images[0]} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        )}
      </div>
      <div className="card-body">
        <p className="text-sm text-slate-500">{p.location}, {p.type}</p>
        <h3 className="text-xl">{p.title}</h3>
        <p className="text-sm">{p.bedrooms} bed, {p.bathrooms} bath</p>
        <p className="text-2xl">৳{p.rent.toLocaleString()} <span className="text-sm">/ {p.rentType}</span></p>
        <Link href={`/properties/${p._id}`} className="btn mt-auto bg-[#1d3b4c] text-white">View Details</Link>
      </div>
    </article>
  );
}
