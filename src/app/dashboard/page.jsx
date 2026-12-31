"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/users/me").then(setUser).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-error">{error}</p>;
  if (!user) return <span className="loading loading-spinner" />;
  return (
    <div className="my-10 border-t-4 border-[#b9975b] bg-slate-100 p-6">
      <h1 className="text-3xl">{user.name}</h1>
      <p>{user.email}</p>
      <span className="badge btn-brass mt-3">{user.role}</span>
    </div>
  );
}
