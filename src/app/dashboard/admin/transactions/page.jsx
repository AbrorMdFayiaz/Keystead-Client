"use client";
import { useState } from "react";
import Table from "@/components/Table";
import Pager from "@/components/Pager";
import { useApi } from "@/lib/useApi";

export default function TransactionsPage() {
  const [page, setPage] = useState(1);
  const { data, error } = useApi(`/api/admin/transactions?page=${page}`);
  const rows = (data?.items || []).map((t) => [t._id, t.transactionId, t.propertyName, t.tenantName,
    t.ownerName, `৳${t.amount}`, new Date(t.bookingDate).toLocaleDateString()]);
  return (
    <>
      <Table title="Transactions" heads={["Transaction ID", "Property", "Tenant", "Owner", "Amount", "Date"]} rows={rows} error={error} />
      <Pager page={page} total={data?.totalPages} onChange={setPage} />
    </>
  );
}
