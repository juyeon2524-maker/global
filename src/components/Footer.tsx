import Link from "next/link";
import Container from "./Container";
import { footerNav } from "@/lib/nav";
import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-brand-navy-950 text-slate-300">
      <Container className="py-10">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <p className="text-base font-bold text-white">
              {siteConfig.brandName}
            </p>
            <p className="mt-2 text-sm text-slate-400">
              {siteConfig.repName} · {siteConfig.repTitle}
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              {siteConfig.address}
              <br />
              {siteConfig.businessHours}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {footerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-slate-300 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={siteConfig.blogHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white"
            >
              블로그
            </a>
          </nav>

          <div className="flex flex-col gap-2 text-sm">
            <a href={siteConfig.phoneHref} className="hover:text-white">
              전화 {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.kakaoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              카카오톡 상담
            </a>
            <Link href="/reservation" className="hover:text-white">
              상담 예약하기
            </Link>
          </div>
        </div>

        <p className="mt-8 border-t border-white/10 pt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} {siteConfig.brandName}. All rights
          reserved.
        </p>
      </Container>
    </footer>
  );
}
