import Link from "next/link";
import ContentPage from "@/components/ContentPage";
import { articles } from "@/lib/articles";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("셀러 수익성 활용 사례", "주문 손익, 할인, 수수료, 광고비와 반품 비용을 계산하는 가상 사례", "/learn");
export default function Page() { return <ContentPage title="수익성 활용 사례">
 <p>모든 숫자는 계산 원리를 설명하기 위한 가상 조건입니다. 실제 요율과 세금은 정산서 및 적용 기준을 확인하세요.</p>
 <ul className="space-y-5">{articles.map(a => <li key={a.slug}><Link className="text-blue-600 underline font-semibold" href={"/learn/"+a.slug}>{a.title}</Link><p>{a.description}</p></li>)}</ul>
 </ContentPage>; }
