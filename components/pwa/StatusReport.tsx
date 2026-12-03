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
    const [attempt, setAttempt] = useState<string[]>([]);

  async function tryRegister() {
  const out: string[] = [];

  try {
    const res = await fetch("/sw.js", { cache: "no-store" });
    out.push(
      `GET /sw.js → ${res.status} | ${res.headers.get("content-type")}`,
    );

    const text = await res.text();
    out.push(
      `الحجم: ${text.length} حرف | يبدأ بـ: ${text.slice(0, 60).replace(/\s+/g, " ")}`,
    );

    const urls = Array.from(
      text.matchAll(/"?url"?:"([^"]+)"/g),
      (m) => m[1],
    );

    out.push(`عناصر قائمة التخزين: ${urls.length}`);

    const groups = new Map<string, number>();

    for (const u of urls) {
      const key = u.startsWith("/_next/static/")
        ? `/_next/static/*.${u.split(".").pop()}`
        : u.replace(/\d+/g, "N");

      groups.set(key, (groups.get(key) ?? 0) + 1);
    }

    for (const [key, n] of [...groups]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 14)) {
      out.push(`  ${n} × ${key}`);
    }
  } catch (e) {
    out.push(`فشل جلب sw.js: ${String(e)}`);
  }

  for (const type of ["module", "classic"] as const) {
    try {
      const reg = await navigator.serviceWorker.register("/sw.js", {
        scope: "/",
        type,
      });

      out.push(`تسجيل (${type}) نجح، النطاق: ${reg.scope}`);
      break;
    } catch (e) {
      out.push(
        `تسجيل (${type}) فشل: ${
          e instanceof Error ? `${e.name}: ${e.message}` : String(e)
        }`,
      );
    }
  }

  setAttempt(out);
}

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
            <button
        type="button"
        onClick={tryRegister}
        className="min-h-10 w-fit rounded-control bg-primary px-4 text-sm font-bold text-on-primary hover:bg-primary-container"
      >
        جرّب التسجيل الآن
      </button>
      {attempt.length > 0 && (
        <ul className="flex flex-col gap-1 rounded-control bg-surface-low p-4 text-sm">
          {attempt.map((line, i) => (
            <li key={i} dir="auto" className="whitespace-pre-wrap">
              {line}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}