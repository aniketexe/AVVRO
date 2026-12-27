"use client";

import { useState } from "react";
import { LogIn, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type LoginFormProps = { initialError: string | null; nextPath: string };

export function LoginForm({ initialError, nextPath }: LoginFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError);

  async function signInWithGoogle() {
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}` },
    });
    if (signInError) {
      setError(signInError.message);
      setLoading(false);
    }
  }

  return <main className="grid min-h-screen place-items-center bg-slate-50 p-6"><section className="w-full max-w-md rounded-2xl border border-[var(--line)] bg-white p-8 shadow-sm"><div className="mb-8 flex items-center gap-3"><div className="grid size-10 place-items-center rounded-xl bg-[var(--brand)] text-lg font-bold text-white">A</div><div><p className="font-bold tracking-tight">AAVRO</p><p className="text-xs text-[var(--muted)]">Activity Hub</p></div></div><h1 className="text-2xl font-bold tracking-tight">Welcome back</h1><p className="mt-2 text-sm leading-6 text-slate-500">Sign in to access the AAVRO calendar and your company workspace.</p>{error && <div role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}<button onClick={signInWithGoogle} disabled={loading} className="mt-7 flex w-full items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"><LogIn size={18} />{loading ? "Redirecting to Google…" : "Continue with Google"}</button><div className="mt-7 flex items-start gap-2 border-t border-slate-100 pt-5 text-xs leading-5 text-slate-400"><ShieldCheck size={15} className="mt-0.5 shrink-0" />AAVRO uses Supabase Auth to keep your calendar access secure.</div></section></main>;
}
