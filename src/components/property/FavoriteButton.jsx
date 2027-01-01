"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function FavoriteButton({ id }) {
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api("/api/favorites")
      .then((list) => setSaved(list.some((f) => f.propertyId === id)))
      .catch(() => {});
  }, [id]);

  async function toggle() {
    try {
      const result = await api(`/api/favorites/${id}`, { method: saved ? "DELETE" : "POST" });
      setSaved(result.saved);
      setMessage("");
    } catch (e) {
      setMessage(e.message === "Forbidden" ? "Only tenants can save favorites" : e.message);
    }
  }

  return (
    <div>
      <button onClick={toggle} className="btn btn-outline">{saved ? "♥ Saved" : "♡ Add to Favorites"}</button>
      {message && <p className="text-error">{message}</p>}
    </div>
  );
}
