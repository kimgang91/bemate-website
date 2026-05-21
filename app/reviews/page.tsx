import Link from "next/link";
import BuyButton from "@/components/BuyButton";

export const metadata = {
  title: "사용 후기 | BE:MATE 비메이트",
  description: "실제 반려인들이 남긴 비메이트 사용 후기를 만나보세요.",
};

const REVIEWS = [
  {
    name: "은채 님",
    dog: "포메라니안 · 3살",
    rating: 5,
    title: "씻고 나서도 안 긁어요",
    body: "다른 샴푸 쓰면 다음 날 꼭 긁었는데, 비메이트는 처음으로 그게 없었어요. 향도 너무 은은해서 안고 자도 좋아요.",
  },
  {
    name: "수민 님",
    dog: "말티즈 · 5살",
    rating: 5,
    title: "남편이 향 뭐냐고 물어봤어요",
    body: "앰버 바닐라 향이 진짜 독보적. 목욕 후에 집 안이 다 따뜻한 향으로 가득해서 너무 좋아요.",
  },
  {
    name: "지유 님",
    dog: "비숑 · 2살",
    rating: 5,
    title: "눈물자국 옆도 안심",
    body: "얼굴 쪽 닦을 때 항상 조심스러웠는데, 비메이트는 알러지프리라 안심하고 부드럽게 닦아줄 수 있어요.",
  },
  {
    name: "도연 님",
    dog: "푸들 · 1살",
    rating: 5,
    title: "폼 타입이 너무 편해요",
    body: "강아지가 목욕을 싫어해서 빨리 끝내야 했는데, 폼이 바로 나와서 시간이 절반으로 줄었어요.",
  },
  {
    name: "현지 님",
    dog: "시추 · 6살",
    rating: 5,
    title: "모질이 부드러워졌어요",
    body: "나이 든 강아지라 털이 푸석해졌었는데, 몇 번 쓰니까 윤기가 살아나는 게 느껴져요.",
  },
  {
    name: "예린 님",
    dog: "코카스파니엘 · 4살",
    rating: 5,
    title: "잔향이 진짜 오래가요",
    body: "다음 날까지 향이 남아 있어서 너무 좋아요. 인공적인 향이 아니라 거부감도 없어요.",
  },
];

export default function ReviewsPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-gradient-cream py-10 md:py-14">
        <div className="container-narrow text-center">
          <p className="text-eyebrow mb-3">Real Stories</p>
          <h1 className="heading-display text-[1.75rem] leading-[1.2] text-balance sm:text-4xl md:text-5xl">
            먼저 써본 반려인들이
            <br />
            <span className="italic text-amber-600">알아본 차이.</span>
          </h1>
          <div className="mt-5 flex items-center justify-center gap-3 text-[13px] text-cocoa-400 md:text-sm">
            <span className="text-amber-500 text-base md:text-lg">★★★★★</span>
            <span>평균 평점 5.0</span>
          </div>
        </div>
      </section>

      {/* 후기 그리드 */}
      <section className="py-12 md:py-16">
        <div className="container-narrow">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
            {REVIEWS.map((r, idx) => (
              <article
                key={idx}
                className="rounded-2xl border border-cream-200 bg-white/70 p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-glow md:rounded-3xl md:p-6"
              >
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <h3 className="mt-3 text-[15px] font-bold text-cocoa-500 md:text-base">
                  {r.title}
                </h3>
                <p className="mt-2 text-[13px] leading-6 text-cocoa-400 md:text-sm md:leading-7">
                  “{r.body}”
                </p>
                <div className="mt-4 border-t border-cream-200 pt-3 text-[11px] text-cocoa-300 md:text-xs">
                  <span className="font-bold text-cocoa-500">{r.name}</span>
                  <span className="mx-2">·</span>
                  <span>{r.dog}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-cream-200 bg-cream-100/40 p-6 text-center md:mt-12 md:rounded-3xl">
            <p className="text-[13px] text-cocoa-400 md:text-sm">
              ※ 실시간 후기는{" "}
              <a
                href="https://smartstore.naver.com/bemate9192"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-amber-600 underline-offset-4 hover:underline"
              >
                네이버 스마트스토어
              </a>
              에서 확인하실 수 있어요.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-14 md:pb-20">
        <div className="container-narrow">
          <div className="rounded-[1.5rem] bg-cocoa-500 p-7 text-center text-cream-50 sm:p-10 md:rounded-[2.5rem] md:p-14">
            <h2 className="heading-display text-[1.375rem] leading-[1.3] text-cream-50 sm:text-2xl md:text-[2rem]">
              우리 아이도 다음 후기의
              <br />
              <span className="italic text-amber-200">주인공.</span>
            </h2>
            <div className="mt-6 flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
              <BuyButton className="w-full !bg-cream-50 !text-cocoa-500 hover:!bg-amber-100 sm:w-auto">
                지금 구매하기
              </BuyButton>
              <Link
                href="/product"
                className="btn-ghost w-full !border-cream-100/30 !bg-transparent !text-cream-50 hover:!bg-cream-100/10 sm:w-auto"
              >
                제품 자세히 보기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
