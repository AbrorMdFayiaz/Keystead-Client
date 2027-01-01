"use client";
import { useState } from "react";
import Table from "@/components/Table";
import Pager from "@/components/Pager";
import { useApi } from "@/lib/useApi";
import { api } from "@/lib/api";

export default function UsersPage() {
  const [page, setPage] = useState(1);
  const { data, error, setError, reload } = useApi(`/api/admin/users?page=${page}`);
  const change = (id, role) =>
    api(`/api/admin/users/${id}`, { method: "PATCH", body: JSON.stringify({ role }) })
      .then(reload).catch((e) => setError(e.message));

  const rows = (data?.items || []).map((u) => [u._id, u.name, u.email,
    <select key="r" value={u.role || "tenant"} onChange={(e) => change(u._id, e.target.value)} className="select select-sm">
      <option value="tenant">tenant</option><option value="owner">owner</option><option value="admin">admin</option>
    </select>]);

  return (
    <>
      <Table title="All Users" heads={["Name", "Email", "Change Role"]} rows={rows} error={error} />
      <Pager page={page} total={data?.totalPages} onChange={setPage} />
    </>
  );
}
