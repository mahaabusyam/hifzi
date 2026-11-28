import Link from "next/link";
import { BookOpen } from "lucide-react";
import NavLinks from "./NavLinks";
import UserButton from "./UserButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface-lowest">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-on-surface">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary text-on-primary">
            <BookOpen size={20} aria-hidden="true" />
          </span>
          <span className="hidden text-lg font-bold sm:inline">حفظي</span>
        </Link>
        <NavLinks />
<UserButton />
      </div>
    </header>
  );
}