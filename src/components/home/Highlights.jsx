import Link from "next/link";

const reasons = [
  ["Reviewed listings", "An admin approves each property before it appears."],
  ["Secure reservations", "Booking fees are paid online and recorded."],
  ["Clear status", "Track every request from pending to approved."],
];

export default function Highlights() {
  return (
    <div className="mx-auto max-w-6xl p-4">
      <h2 className="mb-8 mt-16 text-4xl">Why Choose Us</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {reasons.map(([title, text]) => (
          <div key={title} className="border-t-4 border-[#b9975b] bg-slate-100 p-6">
            <h3 className="text-2xl">{title}</h3><p>{text}</p>
          </div>
        ))}
      </div>
      <h2 className="mb-8 mt-16 text-4xl">Top Locations</h2>
      <div className="flex flex-wrap gap-3">
        {["Dhanmondi", "Gulshan", "Khulna", "Sylhet", "Chattogram"].map((place) => (
          <Link key={place} href={`/properties?location=${place}`} className="btn btn-outline">{place}</Link>
        ))}
      </div>
    </div>
  );
}
