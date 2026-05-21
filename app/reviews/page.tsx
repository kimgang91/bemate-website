import Link from "next/link";
import BuyButton from "@/components/BuyButton";
import SectionTitle from "@/components/SectionTitle";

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
    body: "다른 샴푸 쓰면 다음 날 꼭 긁었는데, 비메이트는 처음으로 그게 없었어요. 향도 너무 은은해서 안고 자도 좋아요. 이제 정착할 것 같아요.",
  },
  {
    name: "수민 님",
    dog: "말티즈 · 5살",
    rating: 5,
    title: "남편이 향 뭐냐고 물어봤어요",
    body: "앰버 바닐라 향이 진짜 독보적. 목욕 후에 집 안이 다 따뜻한 향으로 가득해서 너무 좋아요. 인공적이지 않고 자연스러워요.",
  },
  {
    name: "지유 님",
    dog: "비숑 · 2살",
    rating: 5,
    title: "눈물자국 옆도 안심",
    body: "얼굴 쪽 닦을 때 항상 조심스러웠는데, 비메이트는 알러지프리라 안심하고 부드럽게 닦아줄 수 있어요. 거품도 풍성해서 헹굼이 쉬워요.",
  },
  {
    name: "도연 님",
    dog: "푸들 · 1살",
    rating: 5,
    title: "폼 타입이 너무 편해요",
    body: "강아지가 목욕을 싫어해서 빨리 끝내야 했는데, 폼이 바로 나와서 시간이 절반으로 줄었어요. 거품 만들 필요가 없어서 진짜 편해요.",
  },
  {
    name: "현지 님",
    dog: "시추 · 6살",
    rating: 5,
    title: "모질이 부드러워졌어요",
    body: "나이 든 강아지라 털이 푸석해졌었는데, 몇 번 쓰니까 윤기가 살아나는 게 느껴져요. 향도 너무 마음에 들어요.",
  },
  {
    name: "예린 님",
    dog: "코카스파니엘 · 4살",
    rating: 5,
    title: "잔향이 진짜 오래가요",
    body: "다음 날까지 향이 남아 있어서 너무 좋아요. 인공적인 향이 아니라서 거부감도 없어요. 발 닦을 때도 같이 써서 편해요.",
  },
];

export default function ReviewsPage() {
  return (
    <>
      <section className="bg-gradient-cream py-14 md:py-20">
        <div className="container-narrow text-center">
          <p className="text-eyebrow mb-3">Real Stories</p>
          <h1 className="heading-display text-[2rem] leading-[1.2] text-balance sm:text-4xl md:text-5xl">
            먼저 써본 반려인들이
            <br />
            <span className="italic text-amber-600">알아본 차이.</span>
          </h1>
          <div className="mt-6 flex items-center justify-center gap-3 text-sm text-cocoa-400">
            <span className="text-amber-500 text-lg">★★★★★</span>
            <span>평균 평점 5.0</span>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-narrow">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((r, idx) => (
              <article key={idx} className="card-soft">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-cocoa-500">
                  {r.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-cocoa-400">
                  “{r.body}”
                </p>
                <div className="mt-6 border-t border-cream-200 pt-4 text-xs text-cocoa-300">
                  <span className="font-medium text-cocoa-500">{r.name}</span>
                  <span className="mx-2">·</span>
                  <span>{r.dog}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-cream-200 bg-cream-100/40 p-8 text-center">
            <p className="text-sm text-cocoa-400">
              ※ 위 후기는 스마트스토어 및 SNS에 게재된 실제 사용자 후기를
              기반으로 재구성된 예시입니다.
            </p>
            <p className="mt-2 text-sm text-cocoa-400">
              실시간 후기는{" "}
              <a
                href="https://smartstore.naver.com/bemate9192"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-amber-600 underline-offset-4 hover:underline"
              >
                네이버 스마트스토어
              </a>
              에서 확인하실 수 있어요.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-32">
        <div className="container-narrow">
          <div className="rounded-[2rem] bg-cocoa-500 p-7 text-center text-cream-50 sm:p-10 md:rounded-[2.5rem] md:p-16">
            <h2 className="heading-display text-[1.5rem] leading-[1.3] text-cream-50 sm:text-2xl md:text-4xl">
              우리 아이도 다음 후기의
              <br />
              <span className="italic text-amber-200">주인공.</span>
            </h2>
            <div className="mt-7 flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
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
