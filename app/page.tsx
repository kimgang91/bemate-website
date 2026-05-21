import Image from "next/image";
import Link from "next/link";
import BuyButton from "@/components/BuyButton";
import SectionTitle from "@/components/SectionTitle";
import {
  LeafShieldIcon,
  PawIcon,
  BubbleIcon,
  ScentWaveIcon,
  HeartPawIcon,
} from "@/components/BenefitIcons";

const BENEFITS = [
  {
    Icon: LeafShieldIcon,
    label: "Allergy-Free",
    title: "알러지 유발 성분 ZERO",
    desc: "후각이 예민한 아이를 위해 알러지 유발 성분을 배제한 알러즈피리 향료만 엄선했어요.",
  },
  {
    Icon: PawIcon,
    label: "Gentle Care",
    title: "민감 피부도 안심",
    desc: "자연유래 세정제와 보호인자로, 얼굴·코 주변에도 안심하고 사용 가능해요.",
  },
  {
    Icon: BubbleIcon,
    label: "All-in-One Foam",
    title: "올인원 폼 타입",
    desc: "샴푸와 발 세정 겸용. 부드러운 거품으로 빠르게 헹궈지는 폼 타입.",
  },
  {
    Icon: ScentWaveIcon,
    label: "Long-Lasting Scent",
    title: "오래 남는 잔향",
    desc: "독보적인 앰버 바닐라 향이 목욕 후에도 온 집 안을 포근하게 채워줘요.",
  },
];

const INGREDIENTS = [
  { name: "자연유래 세정제", desc: "부드러운 폼으로 빠른 헹굼" },
  { name: "자연유래 단백질", desc: "건강하고 윤기있는 모질 케어" },
  { name: "코코넛야자 오일", desc: "보습과 진정에 도움" },
  { name: "로즈마리잎 오일", desc: "두피 건강과 향 밸런스" },
  { name: "귀리가루 추출물", desc: "민감한 피부 진정" },
  { name: "자연유래 보호인자", desc: "피부 장벽 보호" },
  { name: "비타민 B 복합체", desc: "윤기와 영양 공급" },
  { name: "자연유래 보존제", desc: "안심하고 사용하는 안정성" },
];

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
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-cream">
        <div className="pointer-events-none absolute inset-0 bg-noise opacity-60" />
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-blush-100/40 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-amber-100/50 blur-3xl" />

        <div className="container-wide relative grid items-center gap-10 py-14 md:grid-cols-2 md:gap-8 md:py-28">
          <div className="animate-fade-up">
            <p className="text-eyebrow mb-4">Amber Vanilla · Allergy-Free</p>
            <h1 className="heading-display text-[2rem] leading-[1.2] text-balance sm:text-4xl md:text-6xl">
              우리 아이에게 선물하는
              <br />
              <span className="italic text-amber-600">가장 포근한 순간.</span>
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-7 text-cocoa-400 md:text-lg md:leading-8">
              저자극을 선택이 아닌 기준으로.
              <br />
              독보적인 앰버 바닐라 향의 휴식,
              <br />
              비메이트 올인원 강아지 샴푸.
            </p>

            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <BuyButton className="w-full sm:w-auto">지금 구매하기</BuyButton>
              <Link
                href="/product"
                className="btn-ghost w-full sm:w-auto"
              >
                제품 자세히 보기
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-cocoa-400 md:text-xs">
              <div className="flex items-center gap-2">
                <span className="text-amber-500">★★★★★</span>
                <span>5.0 · 누적 후기</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                <span>네이버 · 쿠팡 ‘저자극 강아지 샴푸’ 검색 노출</span>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-up">
            <div className="relative mx-auto aspect-square w-full max-w-[20rem] overflow-hidden rounded-[2rem] bg-cream-100 shadow-glow sm:max-w-md sm:rounded-[2.5rem]">
              <Image
                src="/images/product-hero.png"
                alt="BE:MATE 올인원 강아지 샴푸 메인 비주얼"
                fill
                priority
                sizes="(max-width: 768px) 80vw, 500px"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-2 hidden rounded-2xl bg-white/90 px-5 py-3 shadow-soft backdrop-blur md:block">
              <p className="text-[10px] uppercase tracking-[0.2em] text-amber-500">
                Foaming Shampoo
              </p>
              <p className="mt-1 text-sm font-medium text-cocoa-500">
                300ml · 10.14 fl oz
              </p>
            </div>
            <div className="absolute -right-2 top-6 hidden rounded-2xl bg-cocoa-500 px-5 py-3 text-cream-50 shadow-glow md:block">
              <p className="text-[10px] uppercase tracking-[0.2em] text-amber-200">
                Hero Scent
              </p>
              <p className="mt-1 text-sm font-medium">Amber Vanilla</p>
            </div>
          </div>
        </div>

        {/* 검색 키워드 마퀴 */}
        <div className="relative border-y border-cocoa-200/15 bg-white/40 backdrop-blur-sm">
          <div className="container-wide flex flex-wrap items-center justify-center gap-x-10 gap-y-2 py-4 text-[11px] uppercase tracking-[0.25em] text-cocoa-400 md:text-xs">
            <span>저자극 강아지 샴푸</span>
            <span className="text-amber-400">·</span>
            <span>알러지프리 샴푸</span>
            <span className="text-amber-400">·</span>
            <span>앰버 바닐라</span>
            <span className="text-amber-400">·</span>
            <span>올인원 폼 타입</span>
            <span className="text-amber-400">·</span>
            <span>발 세정 겸용</span>
          </div>
        </div>
      </section>

      {/* 문제 → 해결 (구매 동기 자극) */}
      <section className="py-20 md:py-28">
        <div className="container-narrow">
          <SectionTitle
            eyebrow="Why BE:MATE"
            title={
              <>
                광고만 번지르르한 샴푸 말고,
                <br />
                <span className="italic text-amber-600">까다로운 반려인</span>이
                먼저 찾는 이유.
              </>
            }
            description="비메이트는 작은 자극도 허락하지 않습니다. 진짜 변화는 씻고 난 이후에 보여요."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                bad: "씻고 나면 긁고 빨개지는 피부",
                good: "자연유래 진정 성분으로 차분하게",
              },
              {
                bad: "눈물 흘리며 괴로워하는 목욕 시간",
                good: "얼굴·코 주변까지 안심하는 저자극",
              },
              {
                bad: "인공적이고 독한 향",
                good: "은은한 앰버 바닐라의 포근한 잔향",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-cream-200 bg-cream-50 p-7"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-1 text-base text-blush-300">✕</span>
                  <p className="text-sm leading-7 text-cocoa-300 line-through decoration-blush-200">
                    {item.bad}
                  </p>
                </div>
                <div className="my-4 h-px w-full bg-cream-200" />
                <div className="flex items-start gap-3">
                  <span className="mt-1 text-base text-amber-500">✓</span>
                  <p className="text-sm font-medium leading-7 text-cocoa-500">
                    {item.good}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 베네핏 4가지 */}
      <section className="bg-cream-100/60 py-20 md:py-28">
        <div className="container-narrow">
          <SectionTitle
            eyebrow="Key Benefits"
            title={
              <>
                선택이 아닌 기준,
                <br />
                <span className="italic text-amber-600">네 가지 약속.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b) => (
              <div
                key={b.title}
                className="group relative overflow-hidden rounded-3xl border border-cream-200 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-amber-200 hover:shadow-glow"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cream-100 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream-100 text-amber-700 transition-colors duration-500 group-hover:bg-cocoa-500 group-hover:text-cream-50">
                    <b.Icon className="h-7 w-7" />
                  </div>
                  <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-amber-600">
                    {b.label}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-cocoa-500">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-7 text-cocoa-400">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 제품 비주얼 + 핵심 정보 */}
      <section className="py-20 md:py-28">
        <div className="container-wide grid items-center gap-14 md:grid-cols-2">
          <div className="relative order-1 md:order-2">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2.5rem] bg-cream-100 shadow-glow">
              <Image
                src="/images/product-package.png"
                alt="비메이트 올인원 강아지 샴푸 패키지"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="order-2 md:order-1">
            <p className="text-eyebrow mb-3">The Product</p>
            <h2 className="heading-display text-[1.625rem] leading-[1.25] text-balance sm:text-3xl md:text-5xl">
              비메이트 알러지프리
              <br />
              <span className="italic text-amber-600">올인원 강아지 샴푸</span>
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-cocoa-400 md:text-lg md:leading-8">
              엠버 바닐라 향의 발 세정 겸용 폼 타입.
              <br />
              민감한 피부를 위해, 가장 부드럽게 설계되었습니다.
            </p>

            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-cream-200 py-7">
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-amber-500">
                  용량
                </dt>
                <dd className="mt-2 text-base font-medium text-cocoa-500">
                  300ml / 10.14 fl oz
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-amber-500">
                  향
                </dt>
                <dd className="mt-2 text-base font-medium text-cocoa-500">
                  Amber Vanilla
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-amber-500">
                  타입
                </dt>
                <dd className="mt-2 text-base font-medium text-cocoa-500">
                  올인원 폼 · 발 세정 겸용
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-amber-500">
                  추천
                </dt>
                <dd className="mt-2 text-base font-medium text-cocoa-500">
                  민감 피부 · 전 견종
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <BuyButton className="w-full sm:w-auto">
                스마트스토어에서 구매
              </BuyButton>
              <Link
                href="/product"
                className="btn-ghost w-full sm:w-auto"
              >
                상세 정보 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 향 스토리 */}
      <section className="relative overflow-hidden bg-cocoa-500 py-20 text-cream-50 md:py-28">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-amber-400/15 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-blush-200/10 blur-3xl" />
        <div className="container-narrow relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-eyebrow mb-4 !text-amber-200">Hero Scent</p>
            <h2 className="heading-display text-[1.75rem] leading-[1.25] text-cream-50 sm:text-3xl md:text-5xl">
              Amber Vanilla,
              <br />
              <span className="italic text-amber-200">
                오래 남는 잔향.
              </span>
            </h2>
            <p className="mt-6 text-[15px] leading-8 text-cream-100/80 md:text-lg md:leading-9">
              BE:MATE 올인원 샴푸는 씻는 순간보다
              <br />
              씻고 난 이후를 생각했습니다.
              <br />
              <span className="text-amber-200">향, 남아야 의미 있으니까.</span>
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-3xl gap-4 md:grid-cols-3">
            {[
              {
                t: "Top",
                label: "라이트 머스크 · 시트러스 힌트",
              },
              { t: "Heart", label: "앰버 · 따뜻한 우디 노트" },
              { t: "Base", label: "바닐라 · 포근한 잔향" },
            ].map((n) => (
              <div
                key={n.t}
                className="rounded-3xl border border-cream-100/15 bg-cream-100/5 p-6 text-center backdrop-blur"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-amber-200">
                  {n.t}
                </p>
                <p className="mt-3 text-sm leading-7 text-cream-100/90">
                  {n.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 성분 */}
      <section className="py-20 md:py-28">
        <div className="container-narrow">
          <SectionTitle
            eyebrow="Ingredients"
            title={
              <>
                자연이 준 가장 부드러운 성분,
                <br />
                <span className="italic text-amber-600">
                  그대로 담았습니다.
                </span>
              </>
            }
            description="가장 깨끗하게, 그리고 가장 부드럽게. 8가지 핵심 성분을 균형 있게 배합했습니다."
          />

          <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {INGREDIENTS.map((ing) => (
              <div
                key={ing.name}
                className="group relative overflow-hidden rounded-2xl border border-cream-200 bg-white/70 p-6 transition-all hover:border-amber-200 hover:bg-cream-50"
              >
                <div className="text-sm font-semibold text-cocoa-500">
                  {ing.name}
                </div>
                <div className="mt-2 text-xs leading-6 text-cocoa-300">
                  {ing.desc}
                </div>
                <div className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-amber-100/50 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 후기 */}
      <section className="bg-cream-100/50 py-20 md:py-28">
        <div className="container-narrow">
          <SectionTitle
            eyebrow="Real Reviews"
            title={
              <>
                먼저 써본 반려인들이
                <br />
                <span className="italic text-amber-600">알아본 차이.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <div key={r.name} className="card-soft">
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
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/reviews" className="btn-ghost">
              모든 후기 보기
            </Link>
          </div>
        </div>
      </section>

      {/* 인증 */}
      <section className="py-20 md:py-28">
        <div className="container-narrow">
          <SectionTitle
            eyebrow="Certifications"
            title={
              <>
                숫자가 증명하는
                <br />
                <span className="italic text-amber-600">안심.</span>
              </>
            }
            description="비메이트는 공식 인증을 통해 품질과 안전성을 검증받았습니다."
          />

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              {
                t: "ISO 9001",
                d: "품질 경영 시스템 국제 표준",
              },
              {
                t: "ISO 14001",
                d: "환경 경영 시스템 국제 표준",
              },
              {
                t: "한국애견용품연구소",
                d: "비메이트 올인원 펫샴푸 허가증",
              },
            ].map((c) => (
              <div
                key={c.t}
                className="rounded-3xl border border-cream-200 bg-white/70 p-8 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-amber text-cocoa-500 shadow-soft">
                  ✓
                </div>
                <h3 className="mt-5 text-base font-semibold text-cocoa-500">
                  {c.t}
                </h3>
                <p className="mt-2 text-xs leading-6 text-cocoa-300">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 사회공헌 - Give Back */}
      <section className="pb-4 pt-20 md:pb-8 md:pt-28">
        <div className="container-narrow">
          <div className="relative overflow-hidden rounded-[2rem] border border-blush-100/60 bg-gradient-to-br from-cream-100 via-cream-50 to-blush-50 p-7 sm:p-12 md:rounded-[2.5rem] md:p-16">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blush-100/50 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-amber-100/40 blur-3xl" />

            <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-14">
              <div className="flex justify-center md:justify-start">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white text-amber-700 shadow-soft md:h-32 md:w-32">
                  <div className="absolute inset-0 rounded-full border border-blush-200/60" />
                  <HeartPawIcon className="h-12 w-12 md:h-16 md:w-16" />
                </div>
              </div>

              <div className="text-center md:text-left">
                <p className="text-eyebrow mb-3">Better Tomorrow Together</p>
                <h2 className="heading-display text-[1.5rem] leading-[1.3] text-balance sm:text-3xl md:text-[2.5rem] md:leading-[1.2]">
                  수익금의 일부는 매달
                  <br />
                  <span className="italic text-amber-600">유기견 보호센터</span>로
                  전달됩니다.
                </h2>
                <p className="mt-5 text-[15px] leading-7 text-cocoa-400 md:text-lg md:leading-8">
                  반려동물과 더 나은 내일을,
                  <br className="sm:hidden" />
                  {" "}
                  <span className="font-bold text-cocoa-500">비메이트</span>가
                  함께합니다.
                </p>

                <div className="mt-6 inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-full border border-cocoa-200/30 bg-white/70 px-4 py-2 text-[11px] text-cocoa-400 backdrop-blur md:text-xs">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-blush-200" />
                    매월 정기 후원
                  </span>
                  <span className="text-cream-300">·</span>
                  <span>구매가 함께가 되는 순간</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 마지막 CTA */}
      <section className="pb-20 pt-12 md:pb-32 md:pt-16">
        <div className="container-narrow">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-cream p-7 text-center sm:p-10 md:rounded-[2.5rem] md:p-20">
            <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-amber-200/40 blur-3xl" />
            <div className="absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-blush-100/50 blur-3xl" />
            <div className="relative">
              <p className="text-eyebrow mb-4">Tonight, Comfort</p>
              <h2 className="heading-display text-[1.625rem] leading-[1.3] text-balance sm:text-3xl md:text-5xl">
                오늘 밤, 사랑하는 우리 아이에게
                <br />
                <span className="italic text-amber-600">
                  세상에서 가장 아늑한 시간
                </span>
                을.
              </h2>
              <p className="mt-5 text-[15px] leading-7 text-cocoa-400 md:text-lg md:leading-8">
                포근하고 부드러운 앰버 바닐라의 휴식을 선물해 주세요.
              </p>
              <div className="mt-8 flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
                <BuyButton className="w-full sm:w-auto">지금 구매하기</BuyButton>
                <Link
                  href="/brand"
                  className="btn-ghost w-full sm:w-auto"
                >
                  브랜드 스토리 보기
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
