"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/actions/auth";

const LINKS = [
  { href: "/agent", label: "Overview", exact: true },
  { href: "/agent/properties", label: "Properties" },
  { href: "/agent/inquiries", label: "Inquiries" },
  { href: "/agent/settings", label: "Settings" },
];

export default function AgentNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex h-14 items-center justify-between gap-3 sm:h-16 lg:gap-6">
          <div className="flex min-w-0 items-center gap-6">
            <Link href="/agent" className="shrink-0 text-base font-extrabold text-white sm:text-lg">
              Haven <span className="text-copper">Agent</span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              {LINKS.map((link) => {
                const active = link.exact
                  ? pathname === link.href
                  : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-copper text-white"
                        : "text-ink/70 hover:bg-stone/60 hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              href="/"
              className="rounded-full px-3 py-2 text-xs font-medium text-ink/70 hover:bg-stone/60 sm:px-4 sm:text-sm"
            >
              View site
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-copper sm:px-4 sm:text-sm"
              >
                Log out
              </button>
            </form>
          </div>
        </div>

        <nav className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {LINKS.map((link) => {
            const active = link.exact
              ? pathname === link.href
              : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-copper text-white"
                    : "text-ink/70 hover:bg-stone/60 hover:text-ink"
                }`}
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