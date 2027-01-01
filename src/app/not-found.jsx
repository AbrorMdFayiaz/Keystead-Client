import Link from "next/link";

export default function NotFound() {
  return (
    <div className="p-20 text-center">
      <h1 className="mb-6 text-3xl">Page not found</h1>
      <Link href="/" className="btn btn-brass">Go home</Link>
    </div>
  );
}
