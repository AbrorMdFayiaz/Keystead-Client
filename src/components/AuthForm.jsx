"use client";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

// Only allow paths inside our own site
function nextPath() {
  const next = new URLSearchParams(window.location.search).get("next");
  return next?.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/";
}

export default function AuthForm({ mode }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isRegister = mode === "register";

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const values = Object.fromEntries(new FormData(e.target));
    const result = isRegister
      ? await authClient.signUp.email(values)
      : await authClient.signIn.email(values);
    if (result.error) {
      setError(result.error.message || "Something went wrong");
      setBusy(false);
    } else {
      window.location.href = nextPath();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto my-12 flex max-w-sm flex-col gap-3 border-t-4 border-[#b9975b] p-6 shadow-xl">
      <h1 className="text-3xl">{isRegister ? "Create account" : "Welcome back"}</h1>
      {isRegister && (
        <>
          <input name="name" placeholder="Name" required className="input w-full" />
          <input name="image" type="url" placeholder="Photo link" className="input w-full" />
        </>
      )}
      <input name="email" type="email" placeholder="Email" required className="input w-full" />
      <input name="password" type="password" placeholder="Password" minLength={8} required className="input w-full" />
      {error && <p className="text-error">{error}</p>}
      <button disabled={busy} className="btn btn-brass">{busy ? "Please wait..." : isRegister ? "Register" : "Login"}</button>
      <button type="button" className="btn btn-outline"
        onClick={() => authClient.signIn.social({ provider: "google", callbackURL: nextPath() })}>
        Continue with Google
      </button>
      <Link href={isRegister ? "/login" : "/register"} className="link text-center">
        {isRegister ? "Already have an account? Login" : "New here? Register"}
      </Link>
    </form>
  );
}
