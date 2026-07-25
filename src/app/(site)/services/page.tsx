import type { Metadata } from "next";
import Container from "@/components/Container";
import { Card, PrimaryButton, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `서비스 | ${siteConfig.brandName}`,
  description:
    "개인보험, 보험 리모델링, 보장분석, 법인보험 서비스를 안내합니다.",
};

const serviceGroups = [
  {
    title: "개인보험",
    desc: "생애주기와 상황에 맞는 보장을 설계합니다.",
    items: [
      "실손보험",
      "암보험",
      "뇌혈관질환",
      "심장질환",
      "운전자보험",
      "어린이보험",
      "태아보험",
      "간병보험",
      "연금보험",
    ],
  },
  {
    title: "보험 리모델링",
    desc: "기존 보험을 점검하고 불필요한 지출을 줄입니다.",
    items: [
      "기존 보험 분석",
      "보험료 절감",
      "중복 보장 제거",
      "부족한 보장 확인",
    ],
  },
  {
    title: "보장분석",
    desc: "지금 내 보장이 충분한지 무료로 확인해 드립니다.",
    items: ["무료 분석", "보장표 정리", "위험 분석", "맞춤 제안"],
  },
  {
    title: "법인보험",
    desc: "대표님과 임원을 위한 법인 전용 플랜입니다.",
    items: ["CEO플랜", "퇴직연금", "임원보장", "절세", "가업승계"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-soft to-white py-16 sm:py-20">
        <Container className="text-center">
          <p className="text-sm font-semibold tracking-wide text-brand-gold-600">
            SERVICE
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-navy-900 sm:text-4xl">
            서비스 안내
          </h1>
          <p className="mt-3 text-slate-600">
            상황에 맞는 보장을 함께 찾아드립니다.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="space-y-16">
          {serviceGroups.map((g) => (
            <div key={g.title}>
              <SectionHeading align="left" title={g.title} description={g.desc} />
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {g.items.map((item) => (
                  <Card
                    key={item}
                    className="flex items-center justify-center text-center text-sm font-semibold text-brand-navy-900"
                  >
                    {item}
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-brand-navy-900 py-16 text-center text-white sm:py-20">
        <Container className="flex flex-col items-center gap-6">
          <h2 className="text-2xl font-bold sm:text-3xl">
            어떤 서비스가 필요한지 함께 확인해 드립니다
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
