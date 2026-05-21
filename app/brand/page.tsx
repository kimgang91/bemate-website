import Image from "next/image";
import Link from "next/link";
import BuyButton from "@/components/BuyButton";
import SectionTitle from "@/components/SectionTitle";
import { HeartPawIcon } from "@/components/BenefitIcons";

export const metadata = {
  title: "브랜드 스토리 | BE:MATE 비메이트",
  description:
    "비메이트는 저자극을 선택이 아닌 기준으로 삼았습니다. 비메이트의 철학과 약속.",
};

export default function BrandPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-cream py-20 md:py-28">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-amber-100/50 blur-3xl" />
        <div className="container-narrow relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-eyebrow mb-4">Our Story</p>
            <h1 className="heading-display text-[2rem] leading-[1.2] text-balance sm:text-4xl md:text-6xl">
              저자극을
              <br />
              <span className="italic text-amber-600">선택이 아닌 기준</span>으로.
            </h1>
            <p className="mt-6 text-[15px] leading-7 text-cocoa-400 md:text-lg md:leading-8">
              비메이트는 후각이 예민한 우리 아이를 위해
              <br />
              알러지 유발 성분을 배제한 향료만을 엄선했습니다.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-wide grid items-center gap-12 md:grid-cols-2">
          <div className="relative">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[20rem] overflow-hidden rounded-[2rem] bg-cream-100 shadow-glow sm:max-w-md sm:rounded-[2.5rem]">
              <Image
                src="/images/product-hero.png"
                alt="BE:MATE 브랜드 비주얼"
                fill
                sizes="(max-width: 768px) 80vw, 500px"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-eyebrow mb-3">Philosophy</p>
            <h2 className="heading-display text-[1.625rem] leading-[1.25] text-balance sm:text-3xl md:text-4xl">
              씻는 순간보다
              <br />
              <span className="italic text-amber-600">씻고 난 이후</span>를 생각합니다.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-cocoa-400 md:text-base md:leading-8">
              <p>
                목욕은 우리 아이에게 가장 가까이서 손길을 전하는 시간이에요.
                그래서 비메이트는 그 시간을 더 안전하고, 더 포근하게 만들고
                싶었습니다.
              </p>
              <p>
                알러지를 유발할 수 있는 성분은 처음부터 배제했어요. 얼굴과 코
                주변에도 안심하고 사용할 수 있도록, 자극이 될 수 있는 모든
                요소를 신중히 골라냈습니다.
              </p>
              <p>
                향, 남아야 의미 있으니까. 독보적인 앰버 바닐라 향으로 목욕 후
                포근한 휴식이 오래 이어지길 바랐습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cocoa-500 py-20 text-cream-50 md:py-28">
        <div className="container-narrow">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-eyebrow mb-4 !text-amber-200">Our Promise</p>
            <h2 className="heading-display text-[1.75rem] leading-[1.25] text-cream-50 sm:text-3xl md:text-5xl">
              우리는 이렇게
              <br />
              <span className="italic text-amber-200">약속합니다.</span>
            </h2>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                title: "알러지 유발 성분 배제",
                desc: "처음부터 향료까지, 자극 가능성이 있는 성분은 사용하지 않습니다.",
              },
              {
                num: "02",
                title: "자연유래 핵심 성분",
                desc: "검증된 자연유래 성분을 균형 있게 배합합니다.",
              },
              {
                num: "03",
                title: "정직한 정보 공개",
                desc: "성분과 인증을 투명하게 공개하고, 약속을 지킵니다.",
              },
              {
                num: "04",
                title: "유기견과 함께",
                desc: "수익금의 일부를 매달 유기견 보호센터에 전달합니다.",
              },
            ].map((p) => (
              <div
                key={p.num}
                className="rounded-3xl border border-cream-100/15 bg-cream-100/5 p-7 backdrop-blur"
              >
                <p className="heading-display text-3xl text-amber-200">
                  {p.num}
                </p>
                <h3 className="mt-3 text-base font-bold text-cream-50">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-cream-100/80">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
              { t: "ISO 9001", d: "품질 경영 시스템 국제 표준" },
              { t: "ISO 14001", d: "환경 경영 시스템 국제 표준" },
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

      {/* 사회공헌 강조 */}
      <section className="py-20 md:py-24">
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
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-32">
        <div className="container-narrow">
          <div className="rounded-[2rem] bg-gradient-cream p-7 text-center sm:p-10 md:rounded-[2.5rem] md:p-16">
            <h2 className="heading-display text-[1.625rem] leading-[1.3] text-balance sm:text-3xl md:text-4xl">
              <span className="italic text-amber-600">비메이트</span>의 시작을
              <br />
              함께해 주세요.
            </h2>
            <div className="mt-7 flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
              <BuyButton className="w-full sm:w-auto">제품 구매하기</BuyButton>
              <Link
                href="/product"
                className="btn-ghost w-full sm:w-auto"
              >
                제품 보러가기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
