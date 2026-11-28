"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/surahs", label: "فهرس السور" },
  { href: "/quiz", label: "الاختبار" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="التنقل الرئيسي" className="flex items-center gap-1 sm:gap-2">
      {links.map(({ href, label }) => {
        const active =
          href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-3 py-1 text-sm font-bold transition-colors duration-150 sm:px-4 ${
              active
                ? "bg-secondary-container text-on-secondary-container"
                : "text-on-surface-variant hover:bg-surface-low hover:text-on-surface"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}