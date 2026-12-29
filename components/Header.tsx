"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Menu01Icon,
  Cancel01Icon,
  Call02Icon,
  ArrowDown01Icon,
} from "@hugeicons/core-free-icons";

const NAV_LINKS = [
  { label: "Buy", href: "/listings?listing=sale" },
  { label: "Rent", href: "/listings?listing=rent" },
  { label: "Listings", href: "/listings" },
  { label: "Agents", href: "/#agents" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const PHONE_DISPLAY = "WhatsApp us";
const PHONE_HREF = "https://wa.me/2349040355802?text=" + encodeURIComponent("Hello Haven Realty, I want to book an inspection.");

export default function Header({ solid: solidProp = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solid = solidProp || scrolled || mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          solid
            ? "bg-white/95 backdrop-blur-md border-b border-navy/10"
            : "bg-transparent"
        }`}
      >
        <div className="bg-navy px-6 py-2 text-center text-[13px] font-semibold text-white">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-copper align-middle" />
          Sample website by <a href="https://www.zeewebstudio.com" target="_blank" rel="noreferrer" className="text-white underline decoration-copper decoration-2 underline-offset-4">Zee Web Studio</a>
        </div>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link
            href="/"
            className={`flex items-center gap-2 text-xl font-bold tracking-tight transition-colors ${
              solid ? "text-navy" : "text-white"
            }`}
          >
            Haven Realty
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[15px] font-medium transition-colors hover:text-copper ${
                  solid ? "text-navy" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 rounded-full bg-copper px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-navy"
            >
              <HugeiconsIcon icon={Call02Icon} size={18} strokeWidth={2} />
              {PHONE_DISPLAY}
            </a>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className={`flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${
              solid ? "text-navy" : "text-white"
            }`}
          >
            <HugeiconsIcon icon={Menu01Icon} size={26} strokeWidth={2} />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-60 bg-white transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-20 border-b border-black/5">
          <span className="flex items-center gap-2 text-xl font-bold tracking-tight text-navy">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-copper text-navy text-sm font-extrabold">
              H
            </span>
            Haven Realty
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="text-navy"
            aria-label="Close menu"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={28} />
          </button>
        </div>

        <div className="flex flex-col h-[calc(100%-5rem)] justify-between overflow-y-auto">
          <nav className="flex flex-col px-6 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-5 border-b border-black/5 text-lg font-medium text-navy"
              >
                {link.label}
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  size={20}
                  className="-rotate-90 text-navy/50"
                />
              </Link>
            ))}
          </nav>

          <div className="px-6 py-6 border-t border-black/5">
            <a
              href={PHONE_HREF}
              className="flex items-center justify-center gap-2 rounded-full bg-copper px-5 py-3.5 font-semibold text-white"
            >
              <HugeiconsIcon icon={Call02Icon} size={18} strokeWidth={2} />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
