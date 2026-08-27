"use client";

import { RotateCcw } from "lucide-react";
import { useEffect } from "react";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { const timer = window.setTimeout(reset, 4000); return () => window.clearTimeout(timer); }, [reset]);
  return <main className="flex min-h-dvh items-center justify-center bg-background px-6 text-center"><div className="glass-panel max-w-md rounded-2xl p-8"><p className="eyebrow mb-5">Temporary interruption</p><h1 className="font-heading text-3xl font-bold text-white">Let’s reconnect the system.</h1><p className="mt-4 leading-7 text-muted-text">The page will retry automatically in a moment. You can also retry now.</p><button type="button" onClick={reset} className="primary-button mt-7 w-full"><RotateCcw size={17} aria-hidden="true" /> Retry now</button></div></main>;
}
