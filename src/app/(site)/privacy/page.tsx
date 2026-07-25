import type { Metadata } from "next";
import Container from "@/components/Container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `개인정보처리방침 | ${siteConfig.brandName}`,
};

export default function PrivacyPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="text-2xl font-bold text-brand-navy-900">
          개인정보처리방침
        </h1>
        <p className="mt-6 leading-7 text-slate-600">
          {siteConfig.brandName}은 상담 신청 시 수집한 개인정보를 상담 목적
          외에는 사용하지 않으며, 관련 법령에 따라 안전하게 관리합니다.
          (실제 서비스 운영 시 개인정보 수집 항목, 이용 목적, 보유 기간 등
          법적 요건에 맞는 전문 검토 내용으로 교체해 주세요.)
        </p>
      </Container>
    </section>
  );
}
