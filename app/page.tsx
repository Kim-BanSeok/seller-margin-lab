import { pageMetadata, SITE_URL } from "@/lib/site";
import { Suspense } from "react";
import HomeClient from "./HomeClient";

export const metadata = pageMetadata("셀러 실마진 계산기 | 온라인 셀러 수익성 분석", "수수료·배송비·광고비를 반영한 실마진, 손익분기점과 목표 판매가 계산", "/");

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: "셀러 실마진 계산기", url: SITE_URL, applicationCategory: "BusinessApplication", operatingSystem: "Web", offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" } }) }} />
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
          <div className="text-gray-600 animate-pulse">로딩 중...</div>
        </div>
      }
    >
      <HomeClient />
    </Suspense>
    </>
  );
}
