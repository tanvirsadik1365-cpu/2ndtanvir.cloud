import Brand from "@/components/Brand";

export default function Loading() {
  return <div className="flex min-h-dvh items-center justify-center bg-background px-6" role="status" aria-label="Loading Tanvir.cloud"><div className="text-center"><Brand /><div className="mt-5 h-1 w-44 overflow-hidden rounded-full bg-white/10"><span className="loading-bar block h-full rounded-full bg-gradient-to-r from-primary-blue via-cyan-200 to-accent-violet" /></div><p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted-text">Building your experience</p></div></div>;
}
