"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChefHat } from "lucide-react";
import { clsx } from "clsx";

const links = [
  { href: "/", label: "Home" },
  { href: "/pantry", label: "Pantry" },
  { href: "/equipment", label: "Equipment" },
  { href: "/recipes", label: "Recipes" }
];

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-steel-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-steel-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-basil-700 text-white">
            <ChefHat size={20} aria-hidden="true" />
          </span>
          SmartChef
        </Link>
        <nav className="grid grid-cols-4 gap-1 rounded-lg bg-steel-100 p-1 text-sm font-medium text-steel-500 sm:flex">
          {links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "rounded-md px-3 py-2 text-center transition",
                  active
                    ? "bg-white text-basil-700 shadow-sm"
                    : "hover:bg-white/70 hover:text-steel-900"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
