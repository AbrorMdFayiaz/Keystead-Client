"use client";
import { useApi } from "@/lib/useApi";
import { api } from "@/lib/api";

export default function RequestsPage() {
  const { data, error, setError, reload } = useApi("/api/owner/bookings");

  const decide = (id, status) =>
    api(`/api/owner/bookings/${id}`, { method: "PATCH", body: JSON.stringify({ status }) })
      .then(reload).catch((e) => setError(e.message));

  if (error) return <p className="text-error">{error}</p>;
  if (!data) return <span className="loading loading-spinner" />;
  return (
    <div className="overflow-x-auto">
      <h1 className="mb-4 text-3xl">Booking Requests</h1>
      <table className="table">
        <thead><tr><th>Tenant</th><th>Property</th><th>Amount</th><th>Status / Action</th></tr></thead>
        <tbody>
          {data.map((b) => (
            <tr key={b._id}>
              <td>{b.tenantName}<br />{b.tenantEmail}<br />{b.contact}</td>
              <td>{b.propertyName}<br />Move in: {b.moveInDate}</td>
              <td>৳{b.amount.toLocaleString()}</td>
              <td>
                {b.bookingStatus !== "Pending" ? b.bookingStatus : (
                  <div className="flex gap-2">
                    <button onClick={() => decide(b._id, "Approved")} className="btn btn-sm btn-success">Approve</button>
                    <button onClick={() => decide(b._id, "Rejected")} className="btn btn-sm btn-outline">Reject</button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && <p>No requests yet.</p>}
    </div>
  );
}
