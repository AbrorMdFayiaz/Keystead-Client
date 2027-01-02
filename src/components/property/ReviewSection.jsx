"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function ReviewSection({ id, canReview }) {
  const [reviews, setReviews] = useState([]);
  const [message, setMessage] = useState("");

  const load = useCallback(() => {
    api(`/api/reviews/property/${id}`).then(setReviews).catch((e) => setMessage(e.message));
  }, [id]);

  useEffect(load, [load]);

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    try {
      await api(`/api/reviews/property/${id}`, {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      form.reset();
      setMessage("Review saved");
      load();
    } catch (err) {
      setMessage(err.message === "Forbidden" ? "Only tenants can write reviews" : err.message);
    }
  }

  return (
    <section className="mt-14">
      <h2 className="mb-4 text-3xl">Reviews</h2>
      {canReview && (
      <form onSubmit={submit} className="flex max-w-lg flex-col gap-3">
        <select name="rating" required className="select">
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}
        </select>
        <textarea name="comment" required maxLength={500} placeholder="Write your review" className="textarea w-full" />
        <button className="btn btn-brass">Submit Review</button>
        {message && <p>{message}</p>}
      </form>
      )}
      {reviews.map((r) => (
        <div key={r._id} className="mt-4 border-b pb-4">
          <p className="font-bold">{r.name} <span className="text-[#b9975b]">{"★".repeat(r.rating)}</span></p>
          <p className="text-sm text-slate-500">{r.email}, {new Date(r.date).toLocaleDateString()}</p>
          <p>{r.comment}</p>
        </div>
      ))}
    </section>
  );
}
