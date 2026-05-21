"use client";

import { useState } from "react";

const SMART_STORE_URL = "https://smartstore.naver.com/bemate9192";
const INSTAGRAM_URL = "https://www.instagram.com/bemate.official/";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "제품 문의",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="bg-gradient-cream py-10 md:py-14">
        <div className="container-narrow text-center">
          <p className="text-eyebrow mb-3">Contact</p>
          <h1 className="heading-display text-[1.75rem] leading-[1.2] text-balance sm:text-4xl md:text-5xl">
            언제든 편하게
            <br />
            <span className="italic text-amber-600">말씀해 주세요.</span>
          </h1>
          <p className="mt-4 text-[14px] leading-7 text-cocoa-400 md:text-base md:leading-8">
            제품·구매·제휴 모든 문의를 환영해요.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="container-narrow grid gap-8 md:grid-cols-5 md:gap-10">
          {/* 채널 안내 */}
          <aside className="md:col-span-2">
            <h2 className="heading-display text-xl text-cocoa-500 md:text-2xl">
              연락 채널
            </h2>
            <p className="mt-2 text-[13px] leading-6 text-cocoa-400 md:mt-3 md:text-sm md:leading-7">
              가장 빠르게 답변을 받을 수 있는 채널이에요.
            </p>

            <ul className="mt-5 space-y-3 md:mt-6">
              <li className="rounded-2xl border border-cream-200 bg-white/70 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-amber-500">
                  Instagram
                </p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-base font-medium text-cocoa-500 hover:text-amber-600"
                >
                  @bemate.official
                </a>
                <p className="mt-1 text-xs text-cocoa-300">
                  DM으로 가장 빠르게 답변드려요.
                </p>
              </li>

              <li className="rounded-2xl border border-cream-200 bg-white/70 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-amber-500">
                  Smart Store
                </p>
                <a
                  href={SMART_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-base font-medium text-cocoa-500 hover:text-amber-600"
                >
                  네이버 스마트스토어
                </a>
                <p className="mt-1 text-xs text-cocoa-300">
                  구매·배송·교환은 스마트스토어 톡톡으로.
                </p>
              </li>

              <li className="rounded-2xl border border-cream-200 bg-white/70 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-amber-500">
                  KakaoTalk · Email
                </p>
                <p className="mt-2 text-base font-medium text-cocoa-400">
                  준비중
                </p>
                <p className="mt-1 text-xs text-cocoa-300">
                  오픈 시 본 페이지에 안내드릴게요.
                </p>
              </li>
            </ul>
          </aside>

          {/* 문의 폼 */}
          <div className="md:col-span-3">
            <div className="rounded-2xl border border-cream-200 bg-white/70 p-5 md:rounded-3xl md:p-8">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-amber text-2xl text-cocoa-500 shadow-soft">
                    ✓
                  </div>
                  <h3 className="heading-display mt-6 text-2xl text-cocoa-500">
                    문의가 접수되었어요.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-cocoa-400">
                    빠른 시일 안에 확인 후 답변드리겠습니다.
                    <br />
                    급한 문의는 인스타그램 DM으로 부탁드려요.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: "",
                        email: "",
                        type: "제품 문의",
                        message: "",
                      });
                    }}
                    className="btn-ghost mt-8"
                  >
                    새 문의 작성하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-amber-500">
                        이름
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="w-full rounded-xl border border-cream-200 bg-cream-50 px-4 py-3 text-sm text-cocoa-500 outline-none transition-colors focus:border-amber-400 focus:bg-white"
                        placeholder="홍길동"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-amber-500">
                        이메일
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="w-full rounded-xl border border-cream-200 bg-cream-50 px-4 py-3 text-sm text-cocoa-500 outline-none transition-colors focus:border-amber-400 focus:bg-white"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-amber-500">
                      문의 유형
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) =>
                        setForm({ ...form, type: e.target.value })
                      }
                      className="w-full rounded-xl border border-cream-200 bg-cream-50 px-4 py-3 text-sm text-cocoa-500 outline-none transition-colors focus:border-amber-400 focus:bg-white"
                    >
                      <option>제품 문의</option>
                      <option>구매·배송 문의</option>
                      <option>제휴·협업 문의</option>
                      <option>기타</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-amber-500">
                      메시지
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="w-full resize-none rounded-xl border border-cream-200 bg-cream-50 px-4 py-3 text-sm leading-7 text-cocoa-500 outline-none transition-colors focus:border-amber-400 focus:bg-white"
                      placeholder="문의 내용을 자유롭게 적어주세요."
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2">
                    <p className="text-[11px] leading-5 text-cocoa-300">
                      개인정보는 문의 응답 목적으로만 사용되며,
                      <br />
                      응답 후 안전하게 폐기됩니다.
                    </p>
                    <button type="submit" className="btn-primary shrink-0">
                      보내기
                      <span aria-hidden>→</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
