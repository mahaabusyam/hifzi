"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { surahs } from "@/lib/surahs";
import { useProgress } from "@/store/progress";
import { useUI } from "@/store/ui";

export default function ProfileDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const open = useUI((s) => s.profileOpen);
  const closeProfile = useUI((s) => s.closeProfile);

  const userName = useProgress((s) => s.userName);
  const reviewSurah = useProgress((s) => s.reviewSurah);
  const setUserName = useProgress((s) => s.setUserName);
  const setReviewSurah = useProgress((s) => s.setReviewSurah);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setUserName(String(data.get("name")).trim());
    setReviewSurah(Number(data.get("surah")));
    closeProfile();
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="profile-title"
      onClose={closeProfile}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeProfile();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border border-outline-variant bg-surface-lowest p-0 text-on-surface shadow-xl backdrop:bg-on-surface/40"
    >
      {open && (
        <>
          <header className="flex items-center justify-between border-b border-outline-variant px-6 py-4">
            <h2 id="profile-title" className="text-lg font-bold">
              تعديل الاسم والسورة
            </h2>
            <button
              type="button"
              onClick={closeProfile}
              aria-label="إغلاق النافذة"
              className="flex size-9 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium">الاسم</span>
              <input
                name="name"
                type="text"
                defaultValue={userName}
                maxLength={30}
                placeholder="أدخل اسمك"
                className="min-h-11 rounded-control border border-outline-variant bg-surface-lowest px-4 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium">
                السورة المقررة لمراجعة اليوم
              </span>
              <select
                name="surah"
                defaultValue={reviewSurah}
                className="min-h-11 rounded-control border border-outline-variant bg-surface-lowest px-4 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {surahs.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.id}. {s.name}
                  </option>
                ))}
              </select>
            </label>

            <footer className="flex items-center justify-end gap-2 border-t border-outline-variant pt-4">
              <button
                type="button"
                onClick={closeProfile}
                className="min-h-10 rounded-control px-4 text-sm font-bold text-primary hover:bg-surface-low"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="min-h-10 rounded-control bg-primary px-6 text-sm font-bold text-on-primary hover:bg-primary-container"
              >
                حفظ التغييرات
              </button>
            </footer>
          </form>
        </>
      )}
    </dialog>
  );
}