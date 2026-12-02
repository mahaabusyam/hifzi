"use client";

import { useEffect, useState } from "react";

async function collect(): Promise<string[]> {
  const out: string[] = [];
  out.push(`متصل الآن: ${navigator.onLine ? "نعم" : "لا"}`);
  out.push(
    `مفتوح كتطبيق مثبّت: ${window.matchMedia("(display-mode: standalone)").matches ? "نعم" : "لا"}`,
  );
  if (!("serviceWorker" in navigator)) {
    out.push("Service Worker غير مدعوم");
    return out;
  }
  out.push(
    `Worker يتحكم بهذه الصفحة: ${navigator.serviceWorker.controller ? "نعم" : "لا"}`,
  );

  const regs = await navigator.serviceWorker.getRegistrations();
  out.push(`عدد التسجيلات: ${regs.length}`);
  for (const r of regs) {
    out.push(
      `- النطاق ${r.scope} | active: ${r.active?.state ?? "لا"} | waiting: ${r.waiting ? "نعم" : "لا"} | installing: ${r.installing ? "نعم" : "لا"}`,
    );
    out.push(
      `  السكربت: ${(r.active ?? r.waiting ?? r.installing)?.scriptURL ?? "-"}`,
    );
  }

  const names = await caches.keys();
  out.push(`عدد الكاشات: ${names.length}`);
  for (const name of names) {
    const cache = await caches.open(name);
    out.push(`- ${name}: ${(await cache.keys()).length} عنصر`);
  }

  for (const path of ["/", "/quiz", "/surahs/67", "/quran/67.json", "/~offline"]) {
    const hit = await caches.match(path, { ignoreSearch: true });
    out.push(`مخزّن ${path}: ${hit ? "نعم" : "لا"}`);
  }
  return out;
}

export default function StatusReport() {
  const [lines, setLines] = useState<string[] | null>(null);

  async function refresh() {
    setLines(await collect());
  }

  useEffect(() => {
    void collect().then(setLines);
  }, []);

  return (
    <section className="flex flex-col gap-4 rounded-md border border-outline-variant bg-surface-lowest p-6">
      {lines === null ? (
        <p className="text-sm">جاري الفحص...</p>
      ) : (
        <ul className="flex flex-col gap-1 text-sm">
          {lines.map((line, i) => (
            <li key={i} dir="auto" className="whitespace-pre-wrap">
              {line}
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        onClick={refresh}
        className="min-h-10 w-fit rounded-control border border-outline-variant px-4 text-sm font-bold text-primary hover:bg-surface-low"
      >
        حدّث
      </button>
    </section>
  );
}