"use client";
import { useState } from "react";

const inputs = [["title", "Title"], ["location", "Location"], ["rent", "Rent", "number"], ["bedrooms", "Bedrooms", "number"],
  ["bathrooms", "Bathrooms", "number"], ["size", "Size (sq ft)", "number"]];
const lists = [["amenities", "Amenities (comma separated)"], ["images", "Image links (comma separated)"], ["extraFeatures", "Extra features (comma separated)"]];

export default function PropertyForm({ initial = {}, onSave, label }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    setBusy(true);
    try {
      await onSave(Object.fromEntries(new FormData(form)));
      setMessage("Saved. Waiting for admin approval.");
      if (!initial._id) form.reset();
    } catch (err) {
      setMessage(err.message);
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
      {inputs.map(([name, text, type]) => (
        <input key={name} name={name} type={type || "text"} min="0" placeholder={text} defaultValue={initial[name]} required className="input w-full" />
      ))}
      <select name="type" defaultValue={initial.type || "Apartment"} className="select w-full">
        {["Apartment", "House", "Studio", "Duplex"].map((v) => <option key={v}>{v}</option>)}
      </select>
      <select name="rentType" defaultValue={initial.rentType || "Monthly"} className="select w-full">
        {["Monthly", "Weekly", "Daily"].map((v) => <option key={v}>{v}</option>)}
      </select>
      <textarea name="description" placeholder="Description" defaultValue={initial.description} required className="textarea w-full sm:col-span-2" />
      {lists.map(([name, text]) => (
        <input key={name} name={name} placeholder={text} defaultValue={initial[name]?.join(", ")} className="input w-full sm:col-span-2" />
      ))}
      <button disabled={busy} className="btn btn-brass sm:col-span-2">{label}</button>
      {message && <p className="sm:col-span-2">{message}</p>}
    </form>
  );
}
