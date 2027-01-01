"use client";
import { useState } from "react";
import Table from "@/components/Table";
import PropertyForm from "@/components/owner/PropertyForm";
import { useApi } from "@/lib/useApi";
import { api } from "@/lib/api";

export default function AdminPropertiesPage() {
  const { data, error, setError, reload } = useApi("/api/admin/properties");
  const [rejecting, setRejecting] = useState(null);
  const [editing, setEditing] = useState(null);

  const send = (path, method, body) =>
    api(`/api/admin/properties/${path}`, { method, body: body && JSON.stringify(body) })
      .then(reload).catch((e) => setError(e.message));

  function reject(e) {
    e.preventDefault();
    const feedback = new FormData(e.target).get("feedback");
    send(`${rejecting}/status`, "PATCH", { status: "rejected", feedback });
    setRejecting(null);
  }

  const rows = (data || []).map((p) => [p._id, p.title, p.location, p.status,
    <div key="a" className="flex gap-1">
      <button onClick={() => send(`${p._id}/status`, "PATCH", { status: "approved" })} className="btn btn-xs btn-success">Approve</button>
      <button onClick={() => setRejecting(p._id)} className="btn btn-xs">Reject</button>
      <button onClick={() => setEditing(p)} className="btn btn-xs">Update</button>
      <button onClick={() => window.confirm("Delete this property?") && send(p._id, "DELETE")} className="btn btn-xs btn-error">Delete</button>
    </div>]);

  return (
    <>
      <Table title="All Properties" heads={["Title", "Location", "Status", "Actions"]} rows={rows} error={error} />
      {rejecting && (
        <div className="modal modal-open">
          <form onSubmit={reject} className="modal-box flex flex-col gap-3">
            <textarea name="feedback" required placeholder="Rejection feedback" className="textarea w-full" />
            <button className="btn btn-brass">Reject property</button>
            <button type="button" onClick={() => setRejecting(null)} className="btn btn-ghost">Cancel</button>
          </form>
        </div>
      )}
      {editing && (
        <div className="mt-6">
          <button onClick={() => setEditing(null)} className="btn btn-ghost btn-sm">Cancel update</button>
          <PropertyForm key={editing._id} initial={editing} label="Save changes" onSave={async (values) => {
            await api(`/api/admin/properties/${editing._id}`, { method: "PUT", body: JSON.stringify(values) });
            setEditing(null);
            reload();
          }} />
        </div>
      )}
    </>
  );
}
