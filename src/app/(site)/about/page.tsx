import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import { Card, PrimaryButton, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `대표소개 | ${siteConfig.brandName}`,
  description: `${siteConfig.repName} ${siteConfig.repTitle}의 상담 철학과 전문 분야를 소개합니다.`,
};

const expertise = [
  "실손·건강보험 (암·뇌혈관·심장질환)",
  "보험 리모델링 및 보장분석",
  "법인보험 (CEO플랜·퇴직연금·가업승계)",
  "은퇴설계 및 연금보험",
];

const principles = [
  {
    title: "필요한 것만 권합니다",
    desc: "불필요한 특약이나 중복 보장은 권하지 않습니다.",
  },
  {
    title: "이해할 때까지 설명합니다",
    desc: "어려운 약관 대신 쉬운 말로, 이해하실 때까지 안내합니다.",
  },
  {
    title: "가입 후가 더 중요합니다",
    desc: "가입 이후에도 보장 변화와 청구를 지속적으로 챙겨드립니다.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-soft to-white py-16 sm:py-20">
        <Container className="text-center">
          <p className="text-sm font-semibold tracking-wide text-brand-gold-600">
            ABOUT
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-navy-900 sm:text-4xl">
            대표소개
          </h1>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 sm:grid-cols-[220px_1fr]">
          <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-full bg-brand-soft">
            <Image
              src={siteConfig.repPhoto}
              alt={siteConfig.repName}
              fill
              sizes="192px"
              className="object-cover"
              priority
            />
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-navy-900">
              {siteConfig.repName}
              <span className="ml-2 text-base font-medium text-slate-500">
                {siteConfig.repTitle}
              </span>
            </h2>

            <div className="mt-8">
              <h3 className="text-sm font-semibold tracking-wide text-brand-gold-600">
                인사말
              </h3>
              <p className="mt-2 leading-7 text-slate-600">
                안녕하세요, {siteConfig.repName}입니다. 보험은 평소에는 잘
                느껴지지 않지만, 정작 필요한 순간에 그 진가가 드러나는
                상품입니다. 고객님이 처한 상황을 정확히 이해하고, 꼭 필요한
                보장만 남기는 상담을 약속드립니다.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-semibold tracking-wide text-brand-gold-600">
                상담 철학
              </h3>
              <p className="mt-2 leading-7 text-slate-600">
                판매보다 분석이 먼저입니다. 가입을 권하기 전에 현재 보장
                상태를 함께 확인하고, 부족한 부분과 과도한 부분을 투명하게
                안내해 드립니다.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-semibold tracking-wide text-brand-gold-600">
                왜 보험을 하는가
              </h3>
              <p className="mt-2 leading-7 text-slate-600">
                가까운 사람이 준비 없이 어려움을 겪는 모습을 보며, 보험이
                단순한 금융상품이 아니라 삶의 안전판이라는 것을 느꼈습니다.
                그 경험이 지금의 상담 원칙이 되었습니다.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-brand-soft py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="EXPERTISE" title="전문 분야" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {expertise.map((e) => (
              <Card key={e} className="flex items-center gap-3">
                <span className="text-brand-gold-600">✓</span>
                <span className="font-medium text-brand-navy-900">{e}</span>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="CAREER" title="자격 및 경력" />
          <Card className="mx-auto mt-10 max-w-2xl">
            <ul className="space-y-3 text-sm leading-6 text-slate-600">
              <li>· 보험설계사 자격 보유</li>
              <li>· 개인·법인 보험 컨설팅 다수 진행</li>
              <li>· 보험 리모델링 및 보장분석 전문 상담</li>
              <li>· 지속적인 보험 상품 및 세무 교육 이수</li>
            </ul>
          </Card>
        </Container>
      </section>

      <section className="bg-brand-soft py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="PRINCIPLE" title="상담 원칙" />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {principles.map((p) => (
              <div key={p.title} className="text-center">
                <h3 className="font-bold text-brand-navy-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-navy-900 py-16 text-center text-white sm:py-20">
        <Container className="flex flex-col items-center gap-6">
          <h2 className="text-2xl font-bold sm:text-3xl">
            {siteConfig.repName}에게 직접 상담받아 보세요
          </h2>
          <PrimaryButton
            href="/reservation"
            className="bg-brand-gold-500 hover:bg-brand-gold-600"
          >
            상담예약 하기
          </PrimaryButton>
        </Container>
      </section>
    </>
  );
}
