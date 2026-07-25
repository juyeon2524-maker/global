import type { Metadata } from "next";
import Container from "@/components/Container";
import { Card, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Contact | ${siteConfig.brandName}`,
  description: "전화, 카카오톡, 오시는 길, 이메일 등 연락처 정보입니다.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-soft to-white py-16 sm:py-20">
        <Container className="text-center">
          <p className="text-sm font-semibold tracking-wide text-brand-gold-600">
            CONTACT
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-navy-900 sm:text-4xl">
            문의 및 오시는 길
          </h1>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <h3 className="font-bold text-brand-navy-900">전화</h3>
              <a
                href={siteConfig.phoneHref}
                className="mt-2 block text-sm text-slate-600 hover:text-brand-navy-900"
              >
                {siteConfig.phoneDisplay}
              </a>
              <p className="mt-1 text-xs text-slate-400">
                {siteConfig.businessHours}
              </p>
            </Card>
            <Card>
              <h3 className="font-bold text-brand-navy-900">카카오톡</h3>
              <a
                href={siteConfig.kakaoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm text-slate-600 hover:text-brand-navy-900"
              >
                카카오톡 채널 문의하기
              </a>
            </Card>
            <Card>
              <h3 className="font-bold text-brand-navy-900">이메일</h3>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-2 block text-sm text-slate-600 hover:text-brand-navy-900"
              >
                {siteConfig.email}
              </a>
            </Card>
            <Card>
              <h3 className="font-bold text-brand-navy-900">오시는길</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {siteConfig.address}
              </p>
            </Card>
          </div>
        </Container>
      </section>

      <section className="bg-brand-soft py-16 sm:py-20">
        <Container>
          <SectionHeading align="left" title="오시는 길" />
          <div className="mt-6 flex h-64 items-center justify-center rounded-2xl bg-white text-sm text-slate-400">
            지도 영역 (지도 API 연동 예정)
          </div>
        </Container>
      </section>
    </>
  );
}
