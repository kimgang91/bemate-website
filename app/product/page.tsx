import Image from "next/image";
import Link from "next/link";
import BuyButton from "@/components/BuyButton";
import SectionTitle from "@/components/SectionTitle";
import {
  BubbleIcon,
  LeafShieldIcon,
  ScentWaveIcon,
} from "@/components/BenefitIcons";

export const metadata = {
  title: "제품 | BE:MATE 비메이트 알러지프리 올인원 강아지 샴푸",
  description:
    "비메이트 알러지프리 올인원 강아지 샴푸 300ml. 발 세정 겸용 폼 타입. 앰버 바닐라 향.",
};

const FEATURES = [
  {
    Icon: BubbleIcon,
    title: "간편한 폼 타입 세정",
    desc: "손에 거품이 만들어진 채로 나와 빠르고 간편하게 세정시켜 줍니다.",
  },
  {
    Icon: LeafShieldIcon,
    title: "부드럽고 윤기있는 피모",
    desc: "판테놀·올리브유·아보카도유·콜라겐·실크 펩타이드 성분이 피모를 매끄럽게.",
  },
  {
    Icon: ScentWaveIcon,
    title: "독보적인 앰버 바닐라",
    desc: "후각이 예민한 아이를 위해 알러지 유발 성분을 배제한 향료만 엄선했어요.",
  },
];

const INGREDIENTS = [
  { name: "자연유래 세정제", role: "베이스" },
  { name: "자연유래 단백질", role: "모질 케어" },
  { name: "코코넛야자 오일", role: "보습" },
  { name: "로즈마리잎 오일", role: "두피 건강" },
  { name: "귀리가루 추출물", role: "진정" },
  { name: "자연유래 보호인자", role: "피부 장벽" },
  { name: "비타민 B 복합체", role: "영양" },
  { name: "자연유래 보존제", role: "안정성" },
];

export default function ProductPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-gradient-cream">
        <div className="container-wide grid items-center gap-8 py-10 md:grid-cols-2 md:gap-12 md:py-16">
          <div className="order-2 md:order-1">
            <p className="text-eyebrow mb-3">Signature Product</p>
            <h1 className="heading-display text-[1.625rem] leading-[1.25] text-balance sm:text-3xl md:text-[2.75rem] md:leading-[1.15]">
              비메이트 알러지프리
              <br />
              <span className="italic text-amber-600">
                올인원 강아지 샴푸 300ml
              </span>
            </h1>
            <p className="mt-3 text-[14px] leading-6 text-cocoa-400 md:mt-4 md:text-base md:leading-7">
              엠버 바닐라 · 발 세정 겸용 폼 타입.
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              <span className="chip">Allergy-Free</span>
              <span className="chip">Foam Type</span>
              <span className="chip">Amber Vanilla</span>
              <span className="chip">발 세정 겸용</span>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 border-y border-cocoa-200/20 py-5">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-amber-500">
                  용량
                </dt>
                <dd className="mt-1 text-sm font-bold text-cocoa-500 md:text-base">
                  300ml / 10.14 fl oz
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-amber-500">
                  향
                </dt>
                <dd className="mt-1 text-sm font-bold text-cocoa-500 md:text-base">
                  Amber Vanilla
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-amber-500">
                  타입
                </dt>
                <dd className="mt-1 text-sm font-bold text-cocoa-500 md:text-base">
                  올인원 폼 (발 세정 겸용)
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-amber-500">
                  대상
                </dt>
                <dd className="mt-1 text-sm font-bold text-cocoa-500 md:text-base">
                  민감 피부 · 전 견종
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <BuyButton className="w-full sm:w-auto">
                스마트스토어에서 구매
              </BuyButton>
              <Link href="/faq" className="btn-ghost w-full sm:w-auto">
                사용법 보기
              </Link>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative mx-auto aspect-square w-full max-w-[14rem] overflow-hidden rounded-[1.5rem] bg-cream-100 shadow-glow sm:max-w-[18rem] md:max-w-md md:rounded-[2.5rem]">
              <Image
                src="/images/product-package.png"
                alt="비메이트 올인원 강아지 샴푸 메인 컷"
                fill
                priority
                sizes="(max-width: 768px) 60vw, 500px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Check Points */}
      <section className="py-10 md:py-14">
        <div className="container-wide grid items-start gap-8 md:grid-cols-2 md:gap-12">
          <div className="order-2 md:order-1 md:sticky md:top-20">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[16rem] overflow-hidden rounded-[1.5rem] bg-cream-100 shadow-soft sm:max-w-[20rem] md:max-w-md md:rounded-[2.5rem]">
              <Image
                src="/images/product-hero.png"
                alt="비메이트 제품 디테일"
                fill
                sizes="(max-width: 768px) 60vw, 500px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <p className="text-eyebrow mb-3">Check Points</p>
            <h2 className="heading-display text-[1.5rem] leading-[1.25] text-balance sm:text-3xl md:text-4xl">
              씻고 난 이후를
              <br />
              <span className="italic text-amber-600">생각했습니다.</span>
            </h2>

            <ul className="mt-7 space-y-5">
              {FEATURES.map((f) => (
                <li key={f.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cream-200 bg-cream-50 text-amber-700">
                    <f.Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-bold text-cocoa-500 md:text-base">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-6 text-cocoa-400 md:text-sm md:leading-7">
                      {f.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 성분 */}
      <section className="bg-cream-100/50 py-12 md:py-16">
        <div className="container-narrow">
          <SectionTitle
            eyebrow="All Ingredients"
            title={
              <>
                정직하게 공개하는
                <br />
                <span className="italic text-amber-600">전 성분.</span>
              </>
            }
            description="자연유래 8가지 핵심 성분을 균형 있게 배합했습니다."
          />
          <div className="mt-8 overflow-hidden rounded-2xl border border-cream-200 bg-white/70 md:mt-10">
            <table className="w-full text-left text-[13px] md:text-sm">
              <thead className="bg-cream-100 text-[10px] uppercase tracking-wider text-cocoa-400 md:text-xs">
                <tr>
                  <th className="px-4 py-3 md:px-6">성분</th>
                  <th className="px-4 py-3 md:px-6">역할</th>
                </tr>
              </thead>
              <tbody>
                {INGREDIENTS.map((ing, i) => (
                  <tr
                    key={ing.name}
                    className={i % 2 === 0 ? "bg-white/40" : "bg-transparent"}
                  >
                    <td className="px-4 py-3 font-medium text-cocoa-500 md:px-6">
                      {ing.name}
                    </td>
                    <td className="px-4 py-3 text-cocoa-400 md:px-6">
                      {ing.role}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-[11px] text-cocoa-300 md:text-xs">
            * 자세한 전 성분 표기는 제품 패키지를 참고해주세요.
          </p>
        </div>
      </section>

      {/* 사용 방법 */}
      <section className="py-12 md:py-16">
        <div className="container-narrow">
          <SectionTitle
            eyebrow="How to Use"
            title={
              <>
                목욕 시간을
                <br />
                <span className="italic text-amber-600">휴식의 시간</span>으로.
              </>
            }
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-10 md:grid-cols-4 md:gap-4">
            {[
              { step: "01", title: "충분히 적시기", desc: "미온수로 피모를 충분히 적셔주세요." },
              { step: "02", title: "폼 토출", desc: "펌프를 눌러 부드러운 폼을 받아주세요." },
              { step: "03", title: "마사지", desc: "얼굴·코 주변까지 부드럽게 마사지하듯." },
              { step: "04", title: "꼼꼼히 헹굼", desc: "미온수로 거품이 남지 않게 헹궈주세요." },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-cream-200 bg-white p-5"
              >
                <p className="heading-display text-2xl text-amber-300 md:text-3xl">
                  {s.step}
                </p>
                <h3 className="mt-2 text-sm font-bold text-cocoa-500 md:text-base">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-[12px] leading-6 text-cocoa-400 md:text-[13px]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-14 md:pb-20">
        <div className="container-narrow">
          <div className="relative overflow-hidden rounded-[1.5rem] bg-cocoa-500 p-7 text-center sm:p-10 md:rounded-[2.5rem] md:p-14">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="relative">
              <h2 className="heading-display text-[1.375rem] leading-[1.3] text-cream-50 sm:text-2xl md:text-[2rem]">
                지금 우리 아이에게,
                <br />
                <span className="italic text-amber-200">포근한 한 병.</span>
              </h2>
              <div className="mt-6 flex justify-center">
                <BuyButton className="w-full !bg-cream-50 !text-cocoa-500 hover:!bg-amber-100 sm:w-auto">
                  스마트스토어에서 구매하기
                </BuyButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
