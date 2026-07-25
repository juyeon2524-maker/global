import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function MobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-black/10 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.06)] md:hidden">
      <a
        href={siteConfig.phoneHref}
        className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-xs font-medium text-brand-navy-900"
      >
        <span aria-hidden>📞</span>
        전화
      </a>
      <a
        href={siteConfig.kakaoHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-0.5 border-x border-black/10 py-2.5 text-xs font-medium text-brand-navy-900"
      >
        <span aria-hidden>💬</span>
        카카오톡
      </a>
      <Link
        href="/reservation"
        className="flex flex-col items-center justify-center gap-0.5 bg-brand-gold-500 py-2.5 text-xs font-semibold text-white"
      >
        <span aria-hidden>📅</span>
        예약
      </Link>
    </div>
  );
}
