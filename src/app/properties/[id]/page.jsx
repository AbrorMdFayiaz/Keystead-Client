"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import FavoriteButton from "@/components/property/FavoriteButton";
import ReviewSection from "@/components/property/ReviewSection";
import BookingModal from "@/components/property/BookingModal";
import { authClient } from "@/lib/auth-client";

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const { data: session } = authClient.useSession();
  const [p, setProperty] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/api/properties/${id}`).then(setProperty).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="p-10 text-error">{error}</p>;
  if (!p) return <div className="p-20 text-center"><span className="loading loading-spinner loading-lg" /></div>;
  const user = session?.user;
  const isOwn = Boolean(user) && p.ownerId === user.id;
  const canAct = Boolean(user) && user.role !== "admin" && !isOwn;

  return (
    <div className="mx-auto max-w-5xl p-4">
      <div className="mt-6 h-96 overflow-hidden bg-gradient-to-b from-[#27405f] to-[#e59a6c]">
        {p.images?.[0] && <img src={p.images[0]} alt={p.title} className="h-full w-full object-cover" />}
      </div>
      <h1 className="mt-6 text-4xl">{p.title}</h1>
      <p className="text-slate-500">{p.location}, {p.type}</p>
      <p className="my-3 text-3xl">৳{p.rent.toLocaleString()} <span className="text-base">/ {p.rentType}</span></p>
      <p>{p.bedrooms} bedrooms, {p.bathrooms} bathrooms</p>
      {p.description && <p className="mt-3">{p.description}</p>}
      <p>Size: {p.size || "-"} sq ft</p>
      <p>Amenities: {p.amenities?.join(", ") || "-"}</p>
      <p>Extra features: {p.extraFeatures?.join(", ") || "-"}</p>
      <p>Owner: {p.ownerName || "-"}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {canAct && <BookingModal property={p} />}
        {canAct && <FavoriteButton id={id} />}
        {isOwn && <p className="badge badge-lg">This is your property</p>}
      </div>
      <ReviewSection id={id} canReview={canAct} />
    </div>
  );
}
