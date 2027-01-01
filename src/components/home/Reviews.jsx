export default function Reviews({ items }) {
  return (
    <section className="mx-auto max-w-6xl p-4 pt-16">
      <h2 className="mb-8 text-4xl">Customer Reviews</h2>
      {items.length === 0 && <p>No reviews yet.</p>}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {items.map((r) => (
          <figure key={r._id} className="border border-slate-200 p-5">
            <p className="text-[#b9975b]">{"★".repeat(r.rating)}</p>
            <blockquote className="my-3">{r.comment}</blockquote>
            <figcaption className="font-bold">{r.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
