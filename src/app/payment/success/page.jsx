"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function PaymentSuccessPage() {
  const [message, setMessage] = useState("Confirming your payment...");

  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get("session_id");
    api("/api/payments/confirm", { method: "POST", body: JSON.stringify({ sessionId }) })
      .then((r) => setMessage(`Payment successful. Transaction: ${r.transactionId}`))
      .catch((e) => setMessage(e.message));
  }, []);

  return (
    <div className="p-20 text-center">
      <p className="mb-6 break-all text-xl">{message}</p>
      <Link href="/dashboard/tenant/bookings" className="btn btn-brass">My Bookings</Link>
    </div>
  );
}
