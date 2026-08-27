"use client";

import { CloudOff, RotateCw, Wifi } from "lucide-react";
import { useEffect, useState } from "react";

export default function SiteStatus() {
  const [offline, setOffline] = useState(false);
  const [restored, setRestored] = useState(false);

  useEffect(() => {
    let reloadTimer: ReturnType<typeof setTimeout> | undefined;
    const initialTimer = setTimeout(() => setOffline(!navigator.onLine), 0);
    const handleOffline = () => { setRestored(false); setOffline(true); };
    const handleOnline = () => {
      setOffline(false);
      setRestored(true);
      reloadTimer = setTimeout(() => window.location.reload(), 900);
    };
    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
      clearTimeout(initialTimer);
      if (reloadTimer) clearTimeout(reloadTimer);
    };
  }, []);

  if (!offline && !restored) return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-[80] mx-auto flex max-w-md items-center gap-3 rounded-xl border border-white/15 bg-[#071018]/95 p-3 text-sm text-white shadow-2xl backdrop-blur-xl" role="status">
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${offline ? "bg-amber-400/10 text-amber-300" : "bg-success-green/10 text-success-green"}`}>
        {offline ? <CloudOff size={18} aria-hidden="true" /> : <Wifi size={18} aria-hidden="true" />}
      </span>
      <span className="min-w-0 flex-1"><strong className="block font-semibold">{offline ? "You’re offline" : "Connection restored"}</strong><span className="text-xs text-muted-text">{offline ? "This page stays visible. We’ll reconnect automatically." : "Refreshing the latest version…"}</span></span>
      {offline ? <RotateCw size={16} className="animate-spin text-primary-blue" aria-hidden="true" /> : null}
    </div>
  );
}
