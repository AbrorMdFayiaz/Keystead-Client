"use client";
import Table from "@/components/Table";
import { useApi } from "@/lib/useApi";
import { api } from "@/lib/api";

export default function OwnerRequestsPage() {
  const { data, error, setError, reload } = useApi("/api/admin/owner-requests");

  const decide = (id, status, reason) =>
    api(`/api/admin/owner-requests/${id}`, { method: "PATCH", body: JSON.stringify({ status, reason }) })
      .then(reload).catch((e) => setError(e.message));

  function reject(id) {
    const reason = window.prompt("Reason for rejection");
    if (reason?.trim()) decide(id, "rejected", reason);
  }

  const rows = (data || []).map((r) => [r._id, r.name, r.email, r.message,
    r.status !== "pending" ? r.status : (
      <div key="a" className="flex gap-2">
        <button onClick={() => decide(r._id, "approved")} className="btn btn-xs btn-success">Approve</button>
        <button onClick={() => reject(r._id)} className="btn btn-xs btn-outline">Reject</button>
      </div>
    )]);

  return <Table title="Owner Requests" heads={["Name", "Email", "Message", "Status"]} rows={rows} error={error} />;
}