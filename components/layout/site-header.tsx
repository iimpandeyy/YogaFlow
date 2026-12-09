"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { focusRing } from "./focus-ring";
import { LogoMark } from "./icons";
import { NAV_ITEMS, isActivePath } from "./nav-items";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const navId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Close the small-screen menu after navigating to another page.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    // Close the open menu when keyboard focus moves outside it and the Menu button, so the
    // expanded menu never hides the focused element (WCAG 2.4.11; Issue #19). Focus is not moved.
    function onFocusIn(event: FocusEvent) {
      const target = event.target as Node | null;
      if (!target) return;
      if (navRef.current?.contains(target) || toggleRef.current?.contains(target)) return;
      setMenuOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-sand-200/80 bg-sand-50/95 shadow-[0_10px_30px_-24px_rgb(13_31_25/0.45)] backdrop-blur-md supports-[backdrop-filter]:bg-sand-50/85 [@media(max-height:32rem)]:static">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-4 py-3 sm:px-6 md:py-4 lg:px-8">
        <Link
          href="/"
          className={`inline-flex items-center gap-2.5 rounded-lg py-0.5 font-serif text-[1.875rem] leading-none font-semibold tracking-tight text-forest-900 transition-opacity duration-200 hover:opacity-80 ${focusRing}`}
        >
          <LogoMark className="h-[2.65rem] w-[2.65rem] shrink-0 text-sage-700" />
          <span className="translate-y-px">
            Yoga<span className="font-normal text-sage-700 italic">Flow</span>
          </span>
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-field bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm transition-colors duration-150 hover:bg-sage-50 md:hidden ${focusRing}`}
          aria-expanded={menuOpen}
          aria-controls={navId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {menuOpen ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
          </svg>
          Menu
        </button>
        <nav
          ref={navRef}
          id={navId}
          aria-label="Primary"
          className={`${menuOpen ? "block" : "hidden"} w-full md:block md:w-auto ${menuOpen ? "motion-safe:animate-enter" : ""}`}
        >
          <ul
            role="list"
            className="mt-3 mb-1 flex max-h-[calc(100dvh-5.5rem)] flex-col overflow-y-auto overscroll-contain md:max-h-none md:overflow-visible gap-1 rounded-2xl border border-sand-200 bg-white p-2 shadow-lift md:m-0 md:flex-row md:items-center md:gap-0.5 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none lg:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-base transition-colors duration-200 md:rounded-full md:px-3 md:py-2 md:text-[0.9375rem] lg:px-4 ${focusRing} ${
                      active
                        ? "bg-sage-700 font-semibold text-white underline decoration-white/70 decoration-2 underline-offset-4 shadow-sm md:bg-sage-100 md:text-sage-900 md:decoration-sage-700 md:underline-offset-[7px] md:shadow-none"
                        : "font-medium text-ink hover:bg-sage-100 hover:text-sage-900 md:text-muted md:hover:bg-sage-50 md:hover:text-sage-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
