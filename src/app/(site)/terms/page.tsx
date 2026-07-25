import type { Metadata } from "next";
import Container from "@/components/Container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `이용약관 | ${siteConfig.brandName}`,
};

export default function TermsPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="text-2xl font-bold text-brand-navy-900">이용약관</h1>
        <p className="mt-6 leading-7 text-slate-600">
          본 약관은 {siteConfig.brandName} 웹사이트 이용과 관련한 기본
          사항을 안내합니다. (실제 서비스 운영 시 법률 자문을 거쳐 정식
          약관으로 교체해 주세요.)
        </p>
      </Container>
    </section>
  );
}
