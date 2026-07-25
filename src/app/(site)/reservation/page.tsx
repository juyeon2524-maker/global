"use client";

import { FormEvent, useState } from "react";
import Container from "@/components/Container";
import { Card } from "@/components/ui";
import { siteConfig } from "@/lib/site-config";

const categories = [
  "개인보험 신규가입",
  "보험 리모델링",
  "무료 보장분석",
  "법인보험",
  "기타 문의",
];

const timeSlots = ["오전", "오후", "저녁", "시간 무관"];

export default function ReservationPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: 백엔드/이메일 연동 시 이 위치에서 실제 전송 처리
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section className="py-20 sm:py-28">
        <Container className="max-w-xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold-100 text-2xl text-brand-gold-600">
            ✓
          </div>
          <h1 className="mt-6 text-2xl font-bold text-brand-navy-900">
            상담 신청이 접수되었습니다
          </h1>
          <p className="mt-3 leading-7 text-slate-600">
            빠른 시일 내에 담당자가 확인 후 연락드리겠습니다.
            <br />
            급하신 경우 전화 또는 카카오톡으로 문의해 주세요.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center rounded-full bg-brand-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy-800"
            >
              전화하기
            </a>
            <a
              href={siteConfig.kakaoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-brand-navy-900/20 px-6 py-3 text-sm font-semibold text-brand-navy-900 hover:bg-brand-soft"
            >
              카카오톡 문의
            </a>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <>
      <section className="bg-gradient-to-b from-brand-soft to-white py-16 sm:py-20">
        <Container className="text-center">
          <p className="text-sm font-semibold tracking-wide text-brand-gold-600">
            RESERVATION
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-navy-900 sm:text-4xl">
            상담예약
          </h1>
          <p className="mt-3 text-slate-600">
            간단한 정보를 남겨주시면 확인 후 연락드립니다.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-2xl">
          <Card>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-semibold text-brand-navy-900"
                >
                  이름
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-lg border border-black/10 px-4 py-3 text-sm outline-none focus:border-brand-navy-700"
                  placeholder="홍길동"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-semibold text-brand-navy-900"
                >
                  연락처
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  className="w-full rounded-lg border border-black/10 px-4 py-3 text-sm outline-none focus:border-brand-navy-700"
                  placeholder="010-0000-0000"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-sm font-semibold text-brand-navy-900">
                  상담 분야
                </span>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {categories.map((c) => (
                    <label
                      key={c}
                      className="flex cursor-pointer items-center gap-2 rounded-lg border border-black/10 px-3 py-2.5 text-sm has-[:checked]:border-brand-navy-700 has-[:checked]:bg-brand-soft"
                    >
                      <input
                        type="radio"
                        name="category"
                        value={c}
                        required
                        className="accent-brand-navy-900"
                      />
                      {c}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-sm font-semibold text-brand-navy-900">
                  희망 상담 시간
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((t) => (
                    <label
                      key={t}
                      className="flex cursor-pointer items-center justify-center rounded-lg border border-black/10 px-2 py-2.5 text-sm has-[:checked]:border-brand-navy-700 has-[:checked]:bg-brand-soft"
                    >
                      <input
                        type="radio"
                        name="timeSlot"
                        value={t}
                        required
                        className="sr-only"
                      />
                      {t}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-semibold text-brand-navy-900"
                >
                  문의 내용 (선택)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full rounded-lg border border-black/10 px-4 py-3 text-sm outline-none focus:border-brand-navy-700"
                  placeholder="궁금하신 내용을 자유롭게 남겨주세요."
                />
              </div>

              <label className="flex items-start gap-2 text-xs text-slate-500">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 accent-brand-navy-900"
                />
                <span>
                  상담을 위한 개인정보 수집 및 이용에 동의합니다. (
                  <a href="/privacy" className="underline">
                    개인정보처리방침
                  </a>
                  )
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-brand-navy-900 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-800"
              >
                상담 신청하기
              </button>
            </form>
          </Card>

          <p className="mt-6 text-center text-sm text-slate-500">
            급하신 경우{" "}
            <a href={siteConfig.phoneHref} className="font-semibold text-brand-navy-900">
              {siteConfig.phoneDisplay}
            </a>
            로 바로 전화 주세요.
          </p>
        </Container>
      </section>
    </>
  );
}
