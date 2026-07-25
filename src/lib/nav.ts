export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "HOME", href: "/" },
  { label: "대표소개", href: "/about" },
  { label: "서비스", href: "/services" },
  { label: "보험정보", href: "/insurance" },
  { label: "고객후기", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "상담예약", href: "/reservation" },
];

export const footerNav: NavItem[] = [
  { label: "회사소개", href: "/about" },
  { label: "개인정보처리방침", href: "/privacy" },
  { label: "이용약관", href: "/terms" },
];
