"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CircleCheck, WifiOff } from "lucide-react";

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

function useOnline(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
}

export default function OfflineStatus() {
  const online = useOnline();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    let cancelled = false;
    void navigator.serviceWorker.ready.then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      {ready && (
        <p className="flex items-center justify-center gap-1 py-6 text-xs text-on-surface-variant">
          <CircleCheck size={16} aria-hidden="true" />
          جاهز للعمل بدون إنترنت
        </p>
      )}
      {!online && (
        <div
          role="status"
          className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-md items-center gap-2 rounded-md bg-on-surface px-4 py-3 text-sm text-surface shadow-xl"
        >
          <WifiOff size={18} aria-hidden="true" />
          أنت بدون إنترنت. ما زال بإمكانك القراءة والاختبار وتسجيل تقدمك.
        </div>
      )}
    </>
  );
}