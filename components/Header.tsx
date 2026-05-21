"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { label: "홈", href: "/" },
  { label: "브랜드", href: "/brand" },
  { label: "제품", href: "/product" },
  { label: "후기", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "문의", href: "/contact" },
  {
    label: "인스타그램",
    href: "https://www.instagram.com/bemate.official/",
    external: true,
  },
];

const SMART_STORE_URL = "https://smartstore.naver.com/bemate9192";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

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
          ? "bg-cream-50/90 backdrop-blur-md shadow-[0_1px_0_rgba(92,58,33,0.08)]"
          : "bg-cream-50/60 backdrop-blur-sm"
      }`}
    >
      <div className="container-wide flex h-14 items-center justify-between md:h-16">
        <Link
          href="/"
          className="heading-display text-lg tracking-[0.18em] text-cocoa-500 md:text-xl md:tracking-[0.2em]"
        >
          BE:MATE
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = !item.external && pathname === item.href;
            const baseCls = `relative text-sm font-medium transition-colors ${
              active
                ? "text-cocoa-500"
                : "text-cocoa-400 hover:text-cocoa-500"
            }`;

            if (item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${baseCls} inline-flex items-center gap-1`}
                >
                  {item.label}
                  <span aria-hidden className="text-[10px] opacity-70">
                    ↗
                  </span>
                </a>
              );
            }

            return (
              <Link key={item.href} href={item.href} className={baseCls}>
                {item.label}
                {active && (
                  <span className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-amber-500" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* 구매 버튼 - 모든 화면에서 상시 노출 */}
          <a
            href={SMART_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-cocoa-500 px-3.5 py-2 text-[11px] font-semibold text-cream-50 shadow-soft transition-all hover:bg-cocoa-400 hover:shadow-glow active:scale-[0.97] md:px-5 md:py-2.5 md:text-xs"
          >
            구매하기
            <span aria-hidden className="hidden sm:inline">
              →
            </span>
          </a>

          {/* 모바일 햄버거 */}
          <button
            aria-label="메뉴 열기"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cocoa-200/40 bg-white/60 backdrop-blur md:hidden"
          >
            <span className="flex flex-col gap-1">
              <span
                className={`block h-[1.5px] w-4 bg-cocoa-500 transition-transform ${
                  open ? "translate-y-[5.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-4 bg-cocoa-500 transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-4 bg-cocoa-500 transition-transform ${
                  open ? "-translate-y-[5.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* 모바일 드로어 메뉴 */}
      <div
        className={`overflow-hidden bg-cream-50/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          open ? "max-h-[420px] border-t border-cream-200" : "max-h-0"
        }`}
      >
        <nav className="container-wide flex flex-col py-2">
          {NAV_ITEMS.map((item) => {
            const active = !item.external && pathname === item.href;
            const rowCls = `flex items-center justify-between border-b border-cream-200 py-3.5 text-sm font-medium ${
              active ? "text-amber-600" : "text-cocoa-500"
            }`;

            if (item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className={rowCls}
                >
                  <span>{item.label}</span>
                  <span aria-hidden className="text-cocoa-300">
                    ↗
                  </span>
                </a>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={rowCls}
              >
                <span>{item.label}</span>
                <span aria-hidden className="text-cocoa-300">
                  →
                </span>
              </Link>
            );
          })}
          <a
            href={SMART_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn-primary mt-3 mb-2 w-full"
          >
            스마트스토어에서 구매하기
          </a>
        </nav>
      </div>
    </header>
  );
}
