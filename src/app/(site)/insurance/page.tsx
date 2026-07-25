import type { Metadata } from "next";
import Container from "@/components/Container";
import { Card, PrimaryButton, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `보험정보 | ${siteConfig.brandName}`,
  description:
    "보험상식, 실손보험, 암보험, 보험금청구, 절세, 노후준비, 법인보험 등 유용한 보험정보를 안내합니다.",
};

const topics = [
  { title: "보험상식", desc: "보험 가입 전 꼭 알아야 할 기본 상식" },
  { title: "실손보험", desc: "실손보험 보장 범위와 갱신 시 유의사항" },
  { title: "암보험", desc: "암 진단비·치료비 보장 설계 방법" },
  { title: "보험금청구", desc: "보험금 청구 절차와 준비 서류 안내" },
  { title: "절세", desc: "보험을 활용한 절세 전략" },
  { title: "노후준비", desc: "연금보험을 활용한 은퇴 설계" },
  { title: "법인보험", desc: "법인 대표를 위한 CEO플랜과 절세" },
  { title: "최신 개정", desc: "최근 보험 관련 제도 개정 사항" },
];

export default function InsurancePage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-soft to-white py-16 sm:py-20">
        <Container className="text-center">
          <p className="text-sm font-semibold tracking-wide text-brand-gold-600">
            INSURANCE INFO
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-navy-900 sm:text-4xl">
            보험정보
          </h1>
          <p className="mt-3 text-slate-600">
            어려운 보험, 쉽게 이해할 수 있도록 정리했습니다.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="TOPICS" title="카테고리별 보험정보" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((t) => (
              <Card key={t.title} className="h-full">
                <h3 className="font-bold text-brand-navy-900">{t.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {t.desc}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-navy-900 py-16 text-center text-white sm:py-20">
        <Container className="flex flex-col items-center gap-6">
          <h2 className="text-2xl font-bold sm:text-3xl">
            궁금한 점이 있으신가요?
          </h2>
          <PrimaryButton
            href="/reservation"
            className="bg-brand-gold-500 hover:bg-brand-gold-600"
          >
            무료 상담 신청
          </PrimaryButton>
        </Container>
      </section>
    </>
  );
}
