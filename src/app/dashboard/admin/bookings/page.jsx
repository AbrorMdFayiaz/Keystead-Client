"use client";
import Table from "@/components/Table";
import { useApi } from "@/lib/useApi";

export default function AdminBookingsPage() {
  const { data, error } = useApi("/api/admin/bookings");
  const rows = (data || []).map((b) => [b._id, b.propertyName, b.tenantName, `৳${b.amount}`, b.bookingStatus, b.paymentStatus]);
  return <Table title="All Bookings" heads={["Property", "Tenant", "Amount", "Booking", "Payment"]} rows={rows} error={error} />;
}
