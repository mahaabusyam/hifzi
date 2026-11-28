"use client";

import { User } from "lucide-react";
import { useProgress } from "@/store/progress";
import { useUI } from "@/store/ui";

export default function UserButton() {
  const hydrated = useProgress((s) => s.hydrated);
  const userName = useProgress((s) => s.userName);
  const openProfile = useUI((s) => s.openProfile);

  return (
    <button
      type="button"
      onClick={openProfile}
      aria-label="تعديل الاسم والسورة"
      className="inline-flex items-center gap-1 rounded-full border border-outline-variant bg-surface-low px-3 py-1.5 text-xs font-medium transition-colors duration-150 hover:border-primary"
    >
      <User size={18} className="text-primary" aria-hidden="true" />
      {hydrated && userName && (
        <span className="hidden max-w-24 truncate sm:inline">{userName}</span>
      )}
    </button>
  );
}