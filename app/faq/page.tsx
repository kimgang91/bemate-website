"use client";

import { useState } from "react";
import Link from "next/link";
import BuyButton from "@/components/BuyButton";

const FAQ_GROUPS = [
  {
    title: "제품",
    items: [
      {
        q: "어떤 강아지에게 사용할 수 있나요?",
        a: "비메이트 올인원 샴푸는 민감한 피부를 가진 아이를 포함해 전 견종에게 사용할 수 있습니다. 단, 피부 질환 치료 중이거나 수의사 처방을 받고 있다면 사용 전 전문가와 상담을 권장드려요.",
      },
      {
        q: "고양이에게도 사용할 수 있나요?",
        a: "본 제품은 강아지 전용으로 개발되었습니다. 고양이는 강아지와 피부 pH 및 성분 민감도가 다르기 때문에 사용을 권장하지 않습니다.",
      },
      {
        q: "알러지가 정말 없나요?",
        a: "알러지 ‘유발’ 가능성이 있는 향료와 자극 성분을 배제했으며, 자연유래 진정 성분을 사용했습니다. 단, 개체별 컨디션에 따라 반응이 다를 수 있으므로 처음 사용 시 소량으로 패치 테스트를 권장드려요.",
      },
      {
        q: "발 세정에도 사용 가능한가요?",
        a: "네, 올인원 폼 타입으로 발 세정 겸용입니다. 산책 후 발만 빠르게 세정할 때도 편하게 사용하실 수 있어요.",
      },
    ],
  },
  {
    title: "사용법",
    items: [
      {
        q: "얼마나 자주 사용하는 것이 좋나요?",
        a: "일반적으로 1~2주에 1회 정도가 권장됩니다. 피부 상태와 활동량에 따라 빈도를 조절해 주세요.",
      },
      {
        q: "얼굴에도 사용해도 되나요?",
        a: "네, 얼굴과 코 주변에도 안심하고 사용하실 수 있도록 알러지 유발 성분을 배제했습니다. 다만 눈에 직접 들어가지 않도록 주의해 주세요.",
      },
      {
        q: "헹굼 후에 향이 얼마나 남나요?",
        a: "앰버 바닐라 향은 잔향이 비교적 오래 유지되도록 설계되었습니다. 개체 모질과 환경에 따라 차이가 있지만, 보통 하루 정도는 은은하게 남아 있어요.",
      },
    ],
  },
  {
    title: "구매·배송",
    items: [
      {
        q: "어디서 구매할 수 있나요?",
        a: "현재 네이버 스마트스토어에서 정식 구매 가능합니다. 자사몰은 준비 중이며, 오픈 시 공지드릴게요.",
      },
      {
        q: "교환/환불은 어떻게 하나요?",
        a: "스마트스토어 정책에 따라 처리됩니다. 구매하신 채널의 ‘문의하기’ 또는 본 사이트의 문의 페이지로 연락 주세요.",
      },
      {
        q: "선물용 포장이 가능한가요?",
        a: "현재 별도 선물 포장은 운영하지 않으나, 패키지 자체가 선물에 어울리도록 디자인되어 있어요. 추후 한정판 패키지를 준비 중입니다.",
      },
    ],
  },
];

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-cream-200">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-amber-600"
        aria-expanded={open}
      >
        <span className="text-base font-medium text-cocoa-500 md:text-lg">
          {q}
        </span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream-100 transition-transform ${
            open ? "rotate-45" : ""
          }`}
          aria-hidden
        >
          +
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 pb-6" : "max-h-0"
        }`}
      >
        <p className="text-sm leading-7 text-cocoa-400 md:text-base md:leading-8">
          {a}
        </p>
      </div>
    </div>
  );
}

export default function FaqPage() {
  return (
    <>
      <section className="bg-gradient-cream py-10 md:py-14">
        <div className="container-narrow text-center">
          <p className="text-eyebrow mb-3">FAQ</p>
          <h1 className="heading-display text-[1.75rem] leading-[1.2] text-balance sm:text-4xl md:text-5xl">
            가장 많이 묻는
            <br />
            <span className="italic text-amber-600">질문들.</span>
          </h1>
          <p className="mt-4 text-[14px] leading-7 text-cocoa-400 md:text-base md:leading-8">
            처음 사용하시는 분들이 자주 궁금해하시는 내용을 모았어요.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="container-narrow">
          {FAQ_GROUPS.map((group) => (
            <div key={group.title} className="mb-10 last:mb-0 md:mb-12">
              <h2 className="heading-display mb-2 text-xl text-amber-600 md:mb-3 md:text-2xl">
                {group.title}
              </h2>
              <div>
                {group.items.map((item) => (
                  <AccordionItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className="container-narrow">
          <div className="rounded-[1.5rem] bg-cream-100/60 p-7 text-center sm:p-10 md:rounded-[2.5rem] md:p-14">
            <h2 className="heading-display text-[1.375rem] leading-[1.3] text-cocoa-500 sm:text-2xl md:text-[2rem]">
              찾으시는 답이
              <br />
              <span className="italic text-amber-600">없으셨나요?</span>
            </h2>
            <p className="mt-3 text-[13px] text-cocoa-400 md:text-sm">
              궁금한 점은 언제든 편하게 문의해 주세요.
            </p>
            <div className="mt-6 flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
              <Link href="/contact" className="btn-primary w-full sm:w-auto">
                문의 보내기
                <span aria-hidden>→</span>
              </Link>
              <BuyButton variant="ghost" className="w-full sm:w-auto">
                스마트스토어에서 구매
              </BuyButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
