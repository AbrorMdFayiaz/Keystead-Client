"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function OwnerRequestCard() {
  const [request, setRequest] = useState(undefined); // undefined = loading
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/owner-requests/mine").then(setRequest).catch((e) => setError(e.message));
  }, []);

  async function apply(e) {
    e.preventDefault();
    const message = new FormData(e.target).get("message");
    try {
      await api("/api/owner-requests", { method: "POST", body: JSON.stringify({ message }) });
      setRequest({ status: "pending" });
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="mt-6 max-w-md border-t-4 border-[#b9975b] bg-slate-100 p-6">
      <h2 className="text-2xl">Become an owner</h2>
      {error && <p className="text-error">{error}</p>}
      {request === undefined ? (
        !error && <span className="loading loading-spinner" />
      ) : request?.status === "pending" ? (
        <p>Your request is waiting for admin approval.</p>
      ) : (
        <form onSubmit={apply} className="mt-3 flex flex-col gap-3">
          {request?.status === "rejected" && <p className="text-error">Rejected: {request.reason}</p>}
          <textarea name="message" maxLength={500} required
            placeholder="Tell us about your property" className="textarea w-full" />
          <button className="btn btn-brass">Apply to be an owner</button>
        </form>
      )}
    </div>
  );
}