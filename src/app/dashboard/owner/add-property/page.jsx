"use client";
import PropertyForm from "@/components/owner/PropertyForm";
import { api } from "@/lib/api";

export default function AddPropertyPage() {
  const save = (data) => api("/api/owner/properties", { method: "POST", body: JSON.stringify(data) });
  return (
    <>
      <h1 className="mb-4 text-3xl">Add Property</h1>
      <PropertyForm label="Add Property" onSave={save} />
    </>
  );
}
