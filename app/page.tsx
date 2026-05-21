import Link from "next/link";
import BuyButton from "@/components/BuyButton";

const MENU = [
  { label: "브랜드", href: "/brand", desc: "Story" },
  { label: "제품", href: "/product", desc: "Product" },
  { label: "후기", href: "/reviews", desc: "Reviews" },
  { label: "FAQ", href: "/faq", desc: "Help" },
  { label: "문의", href: "/contact", desc: "Contact" },
];

export default function HomePage() {
  return (
    <section className="relative flex h-[calc(100dvh-3.5rem)] w-full overflow-hidden bg-gradient-cream md:h-[calc(100dvh-4rem)]">
      {/* 배경 장식 */}
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-60" />
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-blush-100/40 blur-3xl md:h-96 md:w-96" />
      <div className="pointer-events-none absolute -right-20 -bottom-10 h-72 w-72 rounded-full bg-amber-100/50 blur-3xl md:h-96 md:w-96" />

      {/* 본문 - 풀스크린 안에 핵심 어필 완결 */}
      <div className="container-wide relative my-auto grid w-full items-center gap-4 py-3 md:grid-cols-[1fr_1.3fr] md:gap-10 md:py-8">
        {/* 모바일에선 영상이 위, 데스크탑에선 우측 */}
        <div className="order-1 md:order-2">
          <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-[24rem] md:max-w-[38rem]">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[1.25rem] bg-cream-100 shadow-glow md:rounded-[2rem]">
              {/* 자동 재생 홍보 영상 — 모바일까지 자동 재생되도록 muted + playsInline */}
              <video
                src="/videos/bemate-hero.mp4"
                poster="/images/product-package.png"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label="비메이트 강아지 샴푸 홍보 영상"
                className="absolute inset-0 h-full w-full object-cover object-[88%_50%]"
              />
              {/* 영상 위 살짝의 그라데이션 - 텍스트 가독성 보조 */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cocoa-500/15 to-transparent" />

              {/* LIVE 라벨 - 영상임을 시각적으로 표시 */}
              <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-cocoa-500 backdrop-blur md:left-4 md:top-4 md:px-3 md:py-1.5 md:text-[11px]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blush-300 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blush-300" />
                </span>
                Real Bath
              </div>
            </div>
            {/* 카드 외부 플로팅 배지 — outer div 라서 잘리지 않음 */}
            <div className="absolute -bottom-3 left-3 hidden rounded-2xl bg-white/95 px-4 py-2.5 shadow-soft backdrop-blur md:block">
              <p className="text-[10px] uppercase tracking-[0.2em] text-amber-500">
                Foaming Shampoo
              </p>
              <p className="mt-0.5 text-sm font-bold text-cocoa-500">
                300ml · 10.14 fl oz
              </p>
            </div>
            <div className="absolute -right-3 top-5 hidden rounded-2xl bg-cocoa-500 px-4 py-2.5 text-cream-50 shadow-glow md:block">
              <p className="text-[10px] uppercase tracking-[0.2em] text-amber-200">
                Hero Scent
              </p>
              <p className="mt-0.5 text-sm font-bold">Amber Vanilla</p>
            </div>
          </div>
        </div>

        {/* 카피 */}
        <div className="order-2 text-center md:order-1 md:text-left">
          <p className="text-eyebrow mb-1.5 md:mb-3">
            Amber Vanilla · Allergy-Free
          </p>
          <h1 className="heading-display text-[1.375rem] leading-[1.2] text-balance sm:text-[1.75rem] md:text-[3rem] md:leading-[1.1]">
            우리 아이에게 선물하는
            <br />
            <span className="italic text-amber-600">가장 포근한 순간.</span>
          </h1>
          <p className="mt-2 text-[12px] leading-[1.55] text-cocoa-400 md:mt-5 md:text-base md:leading-7">
            저자극을 선택이 아닌 기준으로.
            <br className="md:hidden" />
            <span className="hidden md:inline"> </span>
            앰버 바닐라 향의 비메이트 올인원 강아지 샴푸.
          </p>

          {/* 신뢰 칩 */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 md:mt-5 md:justify-start">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2.5 py-1 text-[10px] font-semibold text-cocoa-500 backdrop-blur md:text-[11px]">
              <span className="text-amber-500">★</span>
              5.0
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2.5 py-1 text-[10px] font-semibold text-cocoa-500 backdrop-blur md:text-[11px]">
              ISO 9001/14001
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2.5 py-1 text-[10px] font-semibold text-cocoa-500 backdrop-blur md:text-[11px]">
              네이버·쿠팡 검색 노출
            </span>
          </div>

          {/* CTA */}
          <div className="mt-3.5 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-center sm:gap-3 md:mt-6 md:justify-start">
            <BuyButton className="w-full !py-3 sm:w-auto md:!py-3.5">
              지금 구매하기
            </BuyButton>
            <Link
              href="/product"
              className="btn-ghost w-full !py-3 sm:w-auto md:!py-3.5"
            >
              제품 자세히 보기
            </Link>
          </div>

          {/* 메뉴 빠른 액세스 - 풀스크린 안에서 다른 페이지 유도 */}
          <div className="mt-4 md:mt-7">
            <div className="mb-2 flex items-center justify-center gap-2 md:justify-start">
              <span className="h-px w-6 bg-cocoa-300/40 md:w-8" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-cocoa-400">
                더 알아보기
              </span>
              <span className="h-px w-6 bg-cocoa-300/40 md:w-8" />
            </div>
            <nav className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 md:justify-start md:gap-x-4">
              {MENU.map((m, idx) => (
                <span key={m.href} className="flex items-center">
                  <Link
                    href={m.href}
                    className="group inline-flex items-center gap-1 text-[12px] font-semibold text-cocoa-500 transition-colors hover:text-amber-600 md:text-sm"
                  >
                    {m.label}
                    <span
                      aria-hidden
                      className="text-amber-500 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                    >
                      →
                    </span>
                  </Link>
                  {idx < MENU.length - 1 && (
                    <span className="ml-3 text-cocoa-300 md:ml-4">·</span>
                  )}
                </span>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
