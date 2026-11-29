import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col items-center gap-3 px-4 py-16 text-center">
      <SearchX size={40} className="text-outline" aria-hidden="true" />
      <h1 className="text-xl font-bold">السورة غير موجودة</h1>
      <p className="text-sm text-on-surface-variant">
        رقم السورة يجب أن يكون بين 1 و114.
      </p>
      <Link
        href="/surahs"
        className="mt-2 inline-flex min-h-10 items-center rounded-control bg-primary px-5 text-sm font-bold text-on-primary hover:bg-primary-container"
      >
        العودة إلى فهرس السور
      </Link>
    </main>
  );
}