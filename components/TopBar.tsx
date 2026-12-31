"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PawLogo } from "@/components/paws";

const TABS = [
  { href: "/", label: "This month" },
  { href: "/my-pet", label: "My pet" },
  { href: "/help", label: "Help" },
  { href: "/rescuers", label: "For rescuers" },
];

export function TopBar() {
  const path = usePathname();
  const isActive = (href: string) =>
    href === "/" ? path === "/" || path.startsWith("/checkout") : path.startsWith(href);

  return (
    <header className="bg-green text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 pt-5 md:flex-row md:items-center md:justify-between md:px-8 md:py-4">
        <Link href="/" className="flex min-h-11 items-center gap-2 font-display text-[22px] font-extrabold text-sun">
          <PawLogo size={28} />
          <span className="max-[359px]:sr-only">Pick of the Litter</span>
        </Link>
        <nav aria-label="Main" className="flex gap-5 overflow-x-auto">
          {TABS.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={isActive(tab.href) ? "page" : undefined}
              className={`focus-visible:outline-offset-[-3px] flex min-h-11 items-center whitespace-nowrap border-b-[3px] px-2 text-[15px] ${
                isActive(tab.href)
                  ? "border-white font-bold text-white"
                  : "border-transparent text-soft hover:text-white"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}