import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "셀러 실마진 계산기",
  description: "플랫폼 수수료와 배송비, 광고비를 반영하는 온라인 셀러 수익성 분석 도구",
  referrer: "no-referrer",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 5 };
const links = [["/", "계산기"], ["/guide", "계산 가이드"], ["/learn", "활용 사례"], ["/about", "서비스 소개·문의"], ["/privacy", "개인정보처리방침"]];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><head><meta name="google-adsense-account" content="ca-pub-7373977880685678" />
<meta name="google-site-verification" content="lSJTeWuV8EZQIBkHAfSRPQlK59uyaYjsnYH_DhIv2r4" />
<meta name="naver-site-verification" content="249ab66e366ff5b46934242c934777ed2a07507e" /></head><body>
    <header className="border-b bg-white dark:bg-gray-900 dark:text-gray-100">
      <nav aria-label="주 메뉴" className="mx-auto max-w-7xl px-4 py-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
        {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
    </header>
    <main className="min-h-screen">{children}</main>
    <footer className="border-t px-4 py-6 text-sm text-gray-600 dark:text-gray-300">
      <nav aria-label="하단 메뉴" className="mx-auto max-w-7xl flex flex-wrap gap-4">{links.map(([href,label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      <p className="mx-auto max-w-7xl mt-4">계산 결과는 입력 조건에 따른 추정치입니다. 수수료는 판매자 정산서로 확인하세요.</p>
    </footer>
  </body></html>;
}
