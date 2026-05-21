"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "브랜드", href: "/brand" },
  { label: "제품", href: "/product" },
  { label: "후기", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "문의", href: "/contact" },
];

const SMART_STORE_URL = "https://smartstore.naver.com/bemate9192";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream-50/85 backdrop-blur-md shadow-[0_1px_0_rgba(92,58,33,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-wide flex h-16 items-center justify-between md:h-20">
        <Link
          href="/"
          className="heading-display text-xl tracking-[0.18em] text-cocoa-500 md:text-2xl md:tracking-[0.2em]"
        >
          BE:MATE
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-cocoa-400 transition-colors hover:text-cocoa-500"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={SMART_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !px-5 !py-2.5 !text-xs"
          >
            구매하기
            <span aria-hidden>→</span>
          </a>
        </div>

        <button
          aria-label="메뉴 열기"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/60 backdrop-blur md:hidden"
        >
          <span className="flex flex-col gap-1">
            <span
              className={`block h-[1.5px] w-5 bg-cocoa-500 transition-transform ${
                open ? "translate-y-[5.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-cocoa-500 transition-opacity ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-cocoa-500 transition-transform ${
                open ? "-translate-y-[5.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`overflow-hidden bg-cream-50/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          open ? "max-h-96 border-t border-cream-200" : "max-h-0"
        }`}
      >
        <nav className="container-wide flex flex-col py-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-cream-200 py-3 text-sm font-medium text-cocoa-500"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={SMART_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn-primary mt-4 w-full"
          >
            스마트스토어에서 구매하기
          </a>
        </nav>
      </div>
    </header>
  );
}
