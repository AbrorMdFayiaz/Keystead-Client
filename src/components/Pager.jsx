export default function Pager({ page, total = 1, onChange }) {
  return (
    <div className="join mt-4">
      {Array.from({ length: total }, (_, i) => (
        <button key={i} onClick={() => onChange(i + 1)} className={`btn join-item ${page === i + 1 ? "btn-brass" : ""}`}>{i + 1}</button>
      ))}
    </div>
  );
}
