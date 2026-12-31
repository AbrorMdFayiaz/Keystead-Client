import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#b9975b] bg-[#101c24] text-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-5 p-4">
        <Link href="/" className="mr-auto text-2xl">⌂ Keystead</Link>
        <Link href="/">Home</Link>
        <Link href="/properties">All Properties</Link>
        <Link href="/login">Login</Link>
        <Link href="/register" className="btn btn-brass btn-sm">Register</Link>
      </nav>
    </header>
  );
}
