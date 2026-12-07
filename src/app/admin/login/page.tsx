"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin";

  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Invalid passcode.");
        setLoading(false);
        return;
      }
      router.push(nextPath);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-ivory)] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[var(--border-hairline)] bg-[#FFFFFF] p-7 shadow-sm sm:p-9">
        <div className="flex flex-col items-center text-center">
          <BrandLogo variant="compact" />
          <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--accent-gold)]">
            Owner Studio
          </p>
          <h1 className="mt-1 font-editorial text-3xl text-[var(--text-espresso)]">
            Preet&apos;s Atelier Access
          </h1>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">
            Enter your studio passcode to manage outfits, showcase looks, and
            enquiries.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="passcode"
              className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-umber)]"
            >
              Studio Passcode
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                id="passcode"
                type="password"
                required
                autoFocus
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[#FAF7F2] py-3 pl-10 pr-4 text-sm text-[var(--text-espresso)] outline-none focus:border-[var(--accent-burgundy)]"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-[#742533]/10 px-3.5 py-2 text-xs text-[var(--accent-burgundy)]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#241A15] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F2] transition-colors hover:bg-[var(--accent-burgundy)] disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Enter Studio"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--accent-burgundy)]"
          >
            ← Return to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
