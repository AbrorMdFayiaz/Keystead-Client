"use client";

export default function ErrorPage({ reset }) {
  return (
    <div className="p-20 text-center">
      <h1 className="mb-6 text-3xl">Something went wrong</h1>
      <button onClick={reset} className="btn btn-brass">Try again</button>
    </div>
  );
}
