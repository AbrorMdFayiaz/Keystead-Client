"use client";
import { useState } from "react";
import PropertyForm from "@/components/owner/PropertyForm";
import { useApi } from "@/lib/useApi";
import { api } from "@/lib/api";

export default function MyPropertiesPage() {
  const { data, error, setError, reload } = useApi("/api/owner/properties");
  const [editing, setEditing] = useState(null);
  const [feedback, setFeedback] = useState("");

  async function remove(id) {
    if (!window.confirm("Delete this property?")) return;
    await api(`/api/owner/properties/${id}`, { method: "DELETE" }).then(reload).catch((e) => setError(e.message));
  }

  async function save(values) {
    await api(`/api/owner/properties/${editing._id}`, { method: "PUT", body: JSON.stringify(values) });
    setEditing(null);
    reload();
  }

  if (error) return <p className="text-error">{error}</p>;
  if (!data) return <span className="loading loading-spinner" />;
  return (
    <div className="overflow-x-auto">
      <h1 className="mb-4 text-3xl">My Properties</h1>
      <table className="table">
        <thead><tr><th>Title</th><th>Rent</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {data.map((p) => (
            <tr key={p._id}>
              <td>{p.title}</td>
              <td>৳{p.rent.toLocaleString()}</td>
              <td>
                <span className="badge capitalize">{p.status}</span>
                {p.status === "rejected" && (
                  <button aria-label="View feedback" onClick={() => setFeedback(p.feedback || "No feedback given")} className="btn btn-ghost btn-xs">👁️</button>
                )}
              </td>
              <td className="flex gap-2">
                <button onClick={() => setEditing(p)} className="btn btn-sm">Update</button>
                <button onClick={() => remove(p._id)} className="btn btn-sm btn-error btn-outline">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {feedback && (
        <div className="alert mt-4">
          <span>{feedback}</span>
          <button onClick={() => setFeedback("")} className="btn btn-sm">Close</button>
        </div>
      )}
      {editing && (
        <div className="mt-6">
          <button onClick={() => setEditing(null)} className="btn btn-ghost btn-sm">Cancel update</button>
          <PropertyForm key={editing._id} initial={editing} label="Save changes" onSave={save} />
        </div>
      )}
    </div>
  );
}
