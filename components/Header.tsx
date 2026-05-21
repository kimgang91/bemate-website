"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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
  const pathname = usePathname();
  const mobileNavRef = useRef<HTMLDivElement | null>(null);
  const activeChipRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // 활성 메뉴를 가로 스크롤 영역의 가운데로 자연스럽게 이동
  useEffect(() => {
    const chip = activeChipRef.current;
    const wrap = mobileNavRef.current;
    if (!chip || !wrap) return;
    const chipRect = chip.getBoundingClientRect();
    const wrapRect = wrap.getBoundingClientRect();
    const offset =
      chip.offsetLeft - wrap.clientWidth / 2 + chipRect.width / 2;
    wrap.scrollTo({ left: Math.max(0, offset), behavior: "smooth" });
    // wrapRect는 ref 유지를 위해 참조
    void wrapRect;
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream-50/95 backdrop-blur-md shadow-[0_1px_0_rgba(92,58,33,0.08)]"
          : "bg-cream-50/70 backdrop-blur-sm"
      }`}
    >
      {/* 1단: 로고 + 데스크탑 nav + 구매하기 */}
      <div className="container-wide flex h-12 items-center justify-between md:h-16">
        <Link
          href="/"
          className="heading-display text-base tracking-[0.18em] text-cocoa-500 md:text-xl md:tracking-[0.2em]"
        >
          BE:MATE
        </Link>

        {/* 데스크탑 nav — 가로 한 줄 */}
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

        {/* 구매 버튼 — 모든 화면에서 상시 노출 */}
        <a
          href={SMART_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-cocoa-500 px-3.5 py-1.5 text-[11px] font-semibold text-cream-50 shadow-soft transition-all hover:bg-cocoa-400 hover:shadow-glow active:scale-[0.97] md:px-5 md:py-2.5 md:text-xs"
        >
          구매하기
          <span aria-hidden className="hidden sm:inline">
            →
          </span>
        </a>
      </div>

      {/* 2단: 모바일 전용 가로 스크롤 메뉴 — 어느 페이지에서도 상시 노출 */}
      <nav
        aria-label="모바일 메인 메뉴"
        className="border-t border-cream-200/70 md:hidden"
      >
        <div
          ref={mobileNavRef}
          className="scrollbar-hide flex items-center gap-1.5 overflow-x-auto px-3 py-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const active = !item.external && pathname === item.href;
            const chipCls = `inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
              active
                ? "bg-cocoa-500 text-cream-50 shadow-soft"
                : "bg-white/60 text-cocoa-400 hover:text-cocoa-500"
            }`;

            if (item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={chipCls}
                >
                  {item.label}
                  <span aria-hidden className="text-[10px] opacity-70">
                    ↗
                  </span>
                </a>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                ref={active ? activeChipRef : undefined}
                className={chipCls}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
