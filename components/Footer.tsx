"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartPawIcon } from "./BenefitIcons";

export default function Footer() {
  const pathname = usePathname();
  // 메인 풀스크린 랜딩에서는 푸터를 숨김 — 스크롤이 발생하지 않도록
  if (pathname === "/") return null;

  return (
    <footer className="mt-24 bg-cocoa-500 text-cream-100 md:mt-32">
      {/* Give Back 라인 */}
      <div className="border-b border-cream-100/10">
        <div className="container-wide flex flex-col items-center justify-center gap-3 py-5 text-center text-[12px] text-cream-100/80 sm:flex-row sm:gap-4 sm:text-[13px]">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-100/10 text-amber-200">
            <HeartPawIcon className="h-5 w-5" />
          </div>
          <p className="leading-6">
            <span className="font-semibold text-amber-200">
              수익금의 일부는 매달 유기견 보호센터로 전달됩니다.
            </span>
            <span className="hidden text-cream-100/40 sm:inline"> · </span>
            <br className="sm:hidden" />
            반려동물과 더 나은 내일을, 비메이트가 함께합니다.
          </p>
        </div>
      </div>

      <div className="container-wide grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="heading-display text-3xl tracking-[0.2em] text-cream-50">
            BE:MATE
          </div>
          <p className="mt-4 text-sm leading-7 text-cream-100/80">
            저자극을 선택이 아닌 기준으로.<br />
            우리 아이에게 선물하는 가장 포근한 순간.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full border border-cream-100/20 px-3 py-1 text-[11px] text-cream-100/70">
              ISO 9001
            </span>
            <span className="rounded-full border border-cream-100/20 px-3 py-1 text-[11px] text-cream-100/70">
              ISO 14001
            </span>
            <span className="rounded-full border border-cream-100/20 px-3 py-1 text-[11px] text-cream-100/70">
              한국애견용품연구소 인증
            </span>
            <span className="rounded-full border border-blush-200/40 bg-blush-100/10 px-3 py-1 text-[11px] text-blush-100">
              유기견 후원
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-amber-200">
            Shop
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-100/80">
            <li>
              <Link href="/product" className="hover:text-cream-50">
                제품 상세
              </Link>
            </li>
            <li>
              <a
                href="https://smartstore.naver.com/bemate9192"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cream-50"
              >
                네이버 스마트스토어
              </a>
            </li>
            <li>
              <Link href="/reviews" className="hover:text-cream-50">
                사용 후기
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-amber-200">
            Contact
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-100/80">
            <li>
              <a
                href="https://www.instagram.com/bemate.official/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cream-50"
              >
                @bemate.official
              </a>
            </li>
            <li>카카오톡 채널 · 준비중</li>
            <li>이메일 · 준비중</li>
            <li>
              <Link href="/contact" className="hover:text-cream-50">
                문의하기
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-100/10">
        <div className="container-wide flex flex-col items-start justify-between gap-2 py-6 text-[11px] text-cream-100/60 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} BE:MATE. All rights reserved.</p>
          <p>알러지자극 ZERO · Amber Vanilla Edition</p>
        </div>
      </div>
    </footer>
  );
}
