"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";

const navLinks = [
  { href: "/for-sellers", label: "譲りたい方へ" },
  { href: "/for-buyers", label: "引き継ぎたい方へ" },
  { href: "/cases", label: "事業の例" },
  { href: "/area", label: "対象エリア" },
  { href: "/column", label: "コラム" },
  { href: "/about", label: "運営者について" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="shrink-0 font-serif text-base md:text-lg font-bold text-primary">
          {site.name}
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ink/85 hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-white hover:bg-accent-dark transition-colors"
          >
            初回無料相談をする
          </Link>
        </div>

        <button
          type="button"
          aria-label="メニューを開く"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line"
        >
          <span className="sr-only">メニュー</span>
          {open ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-line bg-paper">
          <nav className="container-page flex flex-col py-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-[15px] border-b border-line/70 last:border-none"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-lg bg-accent px-5 py-3 text-center text-sm font-bold text-white"
            >
              初回無料相談をする
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
