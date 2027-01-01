"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function FavoritesPage() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/favorites").then(setRows).catch((e) => setError(e.message));
  }, []);

  async function remove(id) {
    try {
      await api(`/api/favorites/${id}`, { method: "DELETE" });
      setRows((list) => list.filter((f) => f.propertyId !== id));
    } catch (e) {
      setError(e.message);
    }
  }

  if (error) return <p className="text-error">{error}</p>;
  if (!rows) return <span className="loading loading-spinner" />;
  return (
    <div className="overflow-x-auto">
      <h1 className="mb-4 text-3xl">Favorites</h1>
      <table className="table">
        <thead><tr><th>Property</th><th>Location</th><th>Rent</th><th>Action</th></tr></thead>
        <tbody>
          {rows.map((f) => (
            <tr key={f._id}>
              <td><Link href={`/properties/${f.propertyId}`} className="link">{f.title}</Link></td>
              <td>{f.location}</td>
              <td>৳{f.rent.toLocaleString()}</td>
              <td><button onClick={() => remove(f.propertyId)} className="btn btn-sm btn-outline">Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <p>No favorites yet.</p>}
    </div>
  );
}
