import type { Metadata } from "next";
import Container from "@/components/Container";
import { Card, PrimaryButton, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `고객후기 | ${siteConfig.brandName}`,
  description: "실제 상담 고객님들의 후기를 확인해 보세요.",
};

const textReviews = [
  {
    name: "30대 직장인",
    category: "실손보험",
    content:
      "실손보험 갱신 시기에 맞춰 상담받았는데, 중복된 특약을 정리해서 보험료를 줄일 수 있었습니다.",
  },
  {
    name: "40대 자영업자",
    category: "보장분석",
    content:
      "보장분석을 받아보니 정작 필요한 보장이 빠져있었더라고요. 꼼꼼하게 짚어주셔서 감사했습니다.",
  },
  {
    name: "법인 대표",
    category: "법인보험",
    content: "CEO플랜과 절세 관련해서 명확한 기준으로 설명해 주셔서 결정이 쉬웠습니다.",
  },
  {
    name: "30대 예비맘",
    category: "태아보험",
    content:
      "처음 알아보는 태아보험이라 막막했는데, 필요한 보장만 쉽게 짚어주셔서 부담 없이 가입했습니다.",
  },
  {
    name: "50대 주부",
    category: "암보험",
    content:
      "가족력이 있어 고민이 많았는데, 진단비 위주로 꼭 필요한 보장을 설계해 주셔서 마음이 놓였습니다.",
  },
  {
    name: "20대 사회초년생",
    category: "실손보험",
    content:
      "보험을 처음 가입하는 거라 어려운 용어 투성이였는데, 쉬운 말로 하나하나 설명해 주셔서 이해하고 결정할 수 있었습니다.",
  },
  {
    name: "40대 맞벌이 부부",
    category: "어린이보험",
    content:
      "아이 보험 가입 전 여러 곳에 문의했는데, 불필요한 특약 없이 딱 필요한 만큼만 제안해 주셔서 신뢰가 갔습니다.",
  },
  {
    name: "30대 신입 창업자",
    category: "운전자보험",
    content:
      "운전 중 사고 걱정에 급하게 문의드렸는데, 빠르고 명확하게 필요한 보장을 안내해 주셨습니다.",
  },
  {
    name: "60대 은퇴 준비자",
    category: "연금보험",
    content:
      "노후 준비가 막막했는데, 현재 상황에 맞는 연금 설계를 함께 고민해 주셔서 큰 도움이 되었습니다.",
  },
  {
    name: "50대 법인 대표",
    category: "퇴직연금",
    content:
      "법인 퇴직연금과 임원 보장을 한 번에 정리해 주셔서 그동안의 고민이 해결됐습니다.",
  },
  {
    name: "40대 부모",
    category: "간병보험",
    content:
      "부모님 간병 문제로 상담받았는데, 실제 필요한 상황을 기준으로 보장을 설명해 주셔서 이해가 빨랐습니다.",
  },
  {
    name: "30대 보험 리모델링 고객",
    category: "보험 리모델링",
    content:
      "10년 넘은 보험을 정리하고 싶었는데, 해지보다 유지가 유리한 부분까지 짚어주셔서 신뢰가 갔습니다.",
  },
];

export default function ReviewsPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-soft to-white py-16 sm:py-20">
        <Container className="text-center">
          <p className="text-sm font-semibold tracking-wide text-brand-gold-600">
            REVIEW
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-navy-900 sm:text-4xl">
            고객후기
          </h1>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading align="left" title="텍스트 후기" />
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {textReviews.map((r) => (
              <Card key={r.name} className="flex h-full flex-col">
                <span className="w-fit rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand-navy-800">
                  {r.category}
                </span>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                  &ldquo;{r.content}&rdquo;
                </p>
                <p className="mt-4 text-sm font-semibold text-brand-navy-900">
                  {r.name}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-soft py-16 sm:py-20">
        <Container>
          <SectionHeading align="left" title="사진 후기" />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="flex aspect-square items-center justify-center rounded-xl bg-white text-sm text-slate-400"
              >
                사진 준비 중
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading align="left" title="영상 후기" />
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex aspect-video items-center justify-center rounded-xl bg-brand-soft text-sm text-slate-400"
              >
                영상 준비 중
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-navy-900 py-16 text-center text-white sm:py-20">
        <Container className="flex flex-col items-center gap-6">
          <h2 className="text-2xl font-bold sm:text-3xl">
            다음 후기의 주인공이 되어보세요
          </h2>
          <PrimaryButton
            href="/reservation"
            className="bg-brand-gold-500 hover:bg-brand-gold-600"
          >
            예약하기
          </PrimaryButton>
        </Container>
      </section>
    </>
  );
}
