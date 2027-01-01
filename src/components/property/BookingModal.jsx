"use client";
import { useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";

export default function BookingModal({ property }) {
  const dialog = useRef(null);
  const { data: session } = authClient.useSession();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { url } = await api(`/api/payments/checkout/${property._id}`, {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
      });
      window.location.href = url; // Stripe payment page
    } catch (err) {
      setError(err.message === "Forbidden" ? "Only tenants can book" : err.message);
      setBusy(false);
    }
  }

  return (
    <>
      <button onClick={() => dialog.current.showModal()} className="btn btn-brass">Book Property</button>
      <dialog ref={dialog} className="modal">
        <div className="modal-box">
          <h3 className="text-2xl">Book {property.title}</h3>
          <p className="my-2 text-sm">{session?.user.name}, {session?.user.email}</p>
          <form onSubmit={submit} className="flex flex-col gap-3">
            <label>Move-in date
              <input name="moveInDate" type="date" min={new Date().toISOString().slice(0, 10)} required className="input w-full" />
            </label>
            <input name="contact" type="tel" placeholder="Contact number" required className="input w-full" />
            <textarea name="notes" placeholder="Additional notes" maxLength={400} className="textarea w-full" />
            {error && <p className="text-error">{error}</p>}
            <button disabled={busy} className="btn btn-brass">Pay ৳{property.rent.toLocaleString()}</button>
            <button type="button" onClick={() => dialog.current.close()} className="btn btn-ghost">Cancel</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
