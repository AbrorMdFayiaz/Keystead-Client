"use client";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useApi } from "@/lib/useApi";

export default function OwnerHomePage() {
  const { data, error } = useApi("/api/owner/summary");
  if (error) return <p className="text-error">{error}</p>;
  if (!data) return <span className="loading loading-spinner" />;

  const cards = [["Total Earnings", `৳${data.totalEarnings.toLocaleString()}`],
    ["Total Properties", data.totalProperties], ["Total Bookings", data.totalBookings]];

  return (
    <>
      <h1 className="mb-4 text-3xl">Owner Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map(([name, value]) => (
          <div key={name} className="border-t-4 border-[#b9975b] bg-slate-100 p-5">
            <p>{name}</p><p className="text-3xl">{value}</p>
          </div>
        ))}
      </div>
      <h2 className="my-4 text-2xl">Monthly Earnings</h2>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.monthly} margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="earnings" stroke="#b9975b" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}
