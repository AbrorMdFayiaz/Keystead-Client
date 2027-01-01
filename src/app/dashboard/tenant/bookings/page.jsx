"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function MyBookingsPage() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/bookings/mine").then(setRows).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-error">{error}</p>;
  if (!rows) return <span className="loading loading-spinner" />;
  return (
    <div className="overflow-x-auto">
      <h1 className="mb-4 text-3xl">My Bookings</h1>
      <table className="table">
        <thead><tr><th>Property</th><th>Booking Date</th><th>Amount Paid</th><th>Booking</th><th>Payment</th></tr></thead>
        <tbody>
          {rows.map((b) => (
            <tr key={b._id}>
              <td>{b.propertyName}</td>
              <td>{new Date(b.bookingDate).toLocaleDateString()}</td>
              <td>৳{b.amount.toLocaleString()}</td>
              <td><span className="badge">{b.bookingStatus}</span></td>
              <td><span className="badge badge-success">{b.paymentStatus}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <p>No bookings yet.</p>}
    </div>
  );
}
