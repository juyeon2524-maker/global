import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import { Card, PrimaryButton, SecondaryButton, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/lib/site-config";

const services = [
  {
    title: "개인보험",
    desc: "실손·암·뇌혈관·심장질환·운전자·어린이·태아·간병·연금보험까지 상황에 맞는 보장 설계",
    href: "/services",
  },
  {
    title: "보험 리모델링",
    desc: "기존 보험 분석부터 보험료 절감, 중복 보장 제거, 부족한 보장 확인까지",
    href: "/services",
  },
  {
    title: "보장분석",
    desc: "무료 보장분석으로 현재 보장표와 위험을 확인하고 맞춤 제안을 받아보세요",
    href: "/services",
  },
  {
    title: "법인보험",
    desc: "CEO플랜, 퇴직연금, 임원보장, 절세, 가업승계까지 법인 전용 컨설팅",
    href: "/services",
  },
];

const strengths = [
  {
    title: "20년 실무 경험",
    desc: "수많은 개인·법인 고객의 보장을 설계해 온 경험을 바탕으로 상담합니다.",
  },
  {
    title: "숫자보다 이해 우선",
    desc: "어려운 보험 용어 대신 쉬운 표현으로 왜 필요한지부터 설명합니다.",
  },
  {
    title: "가입보다 분석이 먼저",
    desc: "무리한 가입 권유 없이, 현재 보장 상태 분석을 먼저 제안합니다.",
  },
];

const process = [
  { step: "1", title: "상담 신청", desc: "온라인 예약 또는 전화·카카오톡으로 문의" },
  { step: "2", title: "보장 분석", desc: "기존 보험 및 필요 보장 무료 분석" },
  { step: "3", title: "맞춤 제안", desc: "분석 결과를 바탕으로 맞춤 플랜 제안" },
  { step: "4", title: "가입 및 사후관리", desc: "가입 후에도 지속적인 보장 점검" },
];

const insuranceTopics = [
  { title: "실손보험", href: "/insurance" },
  { title: "암보험", href: "/insurance" },
  { title: "보험금청구", href: "/insurance" },
  { title: "절세", href: "/insurance" },
  { title: "노후준비", href: "/insurance" },
  { title: "법인보험", href: "/insurance" },
];

const faqs = [
  {
    q: "상담은 비용이 발생하나요?",
    a: "네, 최초 보장분석 및 상담은 무료로 진행됩니다.",
  },
  {
    q: "지금 보험을 꼭 가입해야 하나요?",
    a: "가입 여부는 분석 이후 함께 판단합니다. 무리한 가입을 권유하지 않습니다.",
  },
  {
    q: "기존 보험이 있어도 상담받을 수 있나요?",
    a: "네, 기존 보험 리모델링 상담이 가장 많이 요청되는 서비스입니다.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-soft to-white">
        <Container className="flex flex-col items-center gap-6 py-20 text-center sm:py-28">
          <p className="text-sm font-semibold tracking-wide text-brand-gold-600">
            {siteConfig.repName} {siteConfig.repTitle}
          </p>
          <h1 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-brand-navy-900 sm:text-5xl">
            내 보장, 지금 이대로 괜찮을까?
          </h1>
          <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            복잡한 보험, 어려운 용어 대신 이해하기 쉬운 설명으로
            <br className="hidden sm:block" />
            지금 나에게 꼭 필요한 보장만 짚어드립니다.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href="/reservation">무료 보장분석 신청</PrimaryButton>
            <SecondaryButton href="/reservation">상담예약</SecondaryButton>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center rounded-full border border-brand-navy-900/20 bg-white px-6 py-3.5 text-sm font-semibold text-brand-navy-900 transition-colors hover:bg-brand-soft"
            >
              전화하기
            </a>
          </div>
        </Container>
      </section>

      {/* 대표 메시지 */}
      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 sm:grid-cols-[1fr_1.4fr] sm:items-center">
          <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full bg-brand-soft sm:h-48 sm:w-48">
            <Image
              src={siteConfig.repPhoto}
              alt={siteConfig.repName}
              fill
              sizes="192px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide text-brand-gold-600">
              대표 메시지
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-brand-navy-900 sm:text-3xl">
              보험은 상품이 아니라, 고객의 삶을 지키는 약속입니다
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              보험은 가입 그 자체가 목적이 아니라, 예상하지 못한 순간에도
              고객의 삶과 가족을 지켜주는 안전장치여야 한다고 생각합니다.
              그래서 저는 상품을 판매하기 전에 고객의 상황을 먼저 이해하고,
              꼭 필요한 보장만 남기는 것을 원칙으로 삼고 있습니다.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-block text-sm font-semibold text-brand-navy-900 underline underline-offset-4"
            >
              대표소개 자세히 보기 →
            </Link>
          </div>
        </Container>
      </section>

      {/* 서비스 */}
      <section className="bg-brand-soft py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="SERVICE"
            title="어떤 도움이 필요하신가요?"
            description="개인보험 신규가입부터 법인보험까지, 상황에 맞는 서비스를 안내해 드립니다."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link key={s.title} href={s.href}>
                <Card className="h-full transition-shadow hover:shadow-md">
                  <h3 className="text-lg font-bold text-brand-navy-900">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {s.desc}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 강점 */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="WHY US" title="이런 점이 다릅니다" />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {strengths.map((s) => (
              <div key={s.title} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold-100 text-brand-gold-600 font-bold">
                  ✓
                </div>
                <h3 className="mt-4 font-bold text-brand-navy-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 상담 프로세스 */}
      <section className="bg-brand-navy-950 py-16 text-white sm:py-20">
        <Container>
          <div className="text-center">
            <p className="text-sm font-semibold tracking-wide text-brand-gold-500">
              PROCESS
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              상담 진행 순서
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-4">
            {process.map((p) => (
              <div key={p.step} className="text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-brand-gold-500 font-bold text-white">
                  {p.step}
                </div>
                <h3 className="mt-4 font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 후기 */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="REVIEW"
            title="고객님들의 이야기"
            description="실제 상담을 받은 고객님들의 후기입니다."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <p className="text-sm leading-6 text-slate-600">
                  &ldquo;어려운 용어를 쉽게 설명해 주셔서 제 상황에 맞는
                  보장을 이해하고 결정할 수 있었습니다.&rdquo;
                </p>
                <p className="mt-4 text-sm font-semibold text-brand-navy-900">
                  고객 후기 {i}
                </p>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <SecondaryButton href="/reviews">후기 더 보기</SecondaryButton>
          </div>
        </Container>
      </section>

      {/* 보험정보 */}
      <section className="bg-brand-soft py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="INSURANCE INFO"
            title="알아두면 좋은 보험정보"
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {insuranceTopics.map((t) => (
              <Link key={t.title} href={t.href}>
                <div className="rounded-xl border border-black/5 bg-white px-5 py-6 text-center font-semibold text-brand-navy-900 transition-shadow hover:shadow-md">
                  {t.title}
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="자주 묻는 질문" />
          <div className="mt-10 space-y-4">
            {faqs.map((f) => (
              <Card key={f.q}>
                <p className="font-bold text-brand-navy-900">Q. {f.q}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  A. {f.a}
                </p>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <SecondaryButton href="/faq">FAQ 전체 보기</SecondaryButton>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-brand-navy-900 py-16 text-center text-white sm:py-20">
        <Container className="flex flex-col items-center gap-6">
          <h2 className="text-2xl font-bold sm:text-3xl">
            지금, 내 보장을 무료로 점검해보세요
          </h2>
          <p className="max-w-lg text-slate-300">
            부담 없이 상담 예약하고 나에게 맞는 보장을 확인해보세요.
          </p>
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
