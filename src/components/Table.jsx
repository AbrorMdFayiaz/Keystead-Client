export default function Table({ title, heads, rows, error }) {
  return (
    <div className="overflow-x-auto">
      <h1 className="mb-4 text-3xl">{title}</h1>
      {error && <p className="text-error">{error}</p>}
      <table className="table">
        <thead><tr>{heads.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map(([key, ...cells]) => <tr key={key}>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
      </table>
      {rows.length === 0 && <p>Nothing to show.</p>}
    </div>
  );
}
