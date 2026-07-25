import type { Metadata } from "next";
import Container from "@/components/Container";
import FaqAccordion, { FaqItem } from "@/components/FaqAccordion";
import { PrimaryButton } from "@/components/ui";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `FAQ | ${siteConfig.brandName}`,
  description: "보험료, 보장, 리모델링, 청구, 상담, 예약 관련 자주 묻는 질문",
};

const faqs: FaqItem[] = [
  {
    category: "보험료",
    q: "보험료를 줄일 수 있는 방법이 있나요?",
    a: "기존 보험을 분석해 중복되거나 불필요한 특약을 정리하면 보험료를 줄일 수 있는 경우가 많습니다.",
  },
  {
    category: "보장",
    q: "제 나이에 필요한 보장은 어떻게 알 수 있나요?",
    a: "연령, 직업, 가족력에 따라 필요한 보장이 다릅니다. 무료 보장분석을 통해 확인해 드립니다.",
  },
  {
    category: "리모델링",
    q: "지금 가입한 보험을 해지해야 하나요?",
    a: "무조건 해지를 권하지 않습니다. 기존 보장을 최대한 유지하면서 부족한 부분만 보완하는 방식을 우선 검토합니다.",
  },
  {
    category: "청구",
    q: "보험금 청구는 어떻게 하나요?",
    a: "필요 서류 안내부터 청구 절차까지 함께 도와드립니다. 상담 시 자세히 안내해 드립니다.",
  },
  {
    category: "상담",
    q: "상담 비용이 발생하나요?",
    a: "최초 상담과 보장분석은 무료로 진행됩니다.",
  },
  {
    category: "예약",
    q: "상담 예약은 어떻게 하나요?",
    a: "상담예약 페이지에서 폼을 작성하시거나, 전화·카카오톡으로 바로 문의하실 수 있습니다.",
  },
];

export default function FaqPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-soft to-white py-16 sm:py-20">
        <Container className="text-center">
          <p className="text-sm font-semibold tracking-wide text-brand-gold-600">
            FAQ
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-navy-900 sm:text-4xl">
            자주 묻는 질문
          </h1>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <FaqAccordion items={faqs} />
        </Container>
      </section>

      <section className="bg-brand-navy-900 py-16 text-center text-white sm:py-20">
        <Container className="flex flex-col items-center gap-6">
          <h2 className="text-2xl font-bold sm:text-3xl">
            원하는 답을 찾지 못하셨나요?
          </h2>
          <PrimaryButton
            href="/reservation"
            className="bg-brand-gold-500 hover:bg-brand-gold-600"
          >
            직접 문의하기
          </PrimaryButton>
        </Container>
      </section>
    </>
  );
}
