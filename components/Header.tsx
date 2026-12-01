import { ArrowUpRight } from "lucide-react";
export default function Header() {
 return <div className="workspace-title">
  <p className="eyebrow"><span /> SELLER WORKSPACE</p>
  <h1 aria-label="셀러 실마진 계산기 — 매출보다 중요한 진짜 남는 금액">매출보다 중요한,<br className="sm:hidden" /> <span>진짜 남는 금액.</span></h1>
  <p className="workspace-description">판매가부터 숨은 비용까지. 한 주문의 수익성을 명확하게 확인하세요.</p>
  <a href="/guide" className="workspace-guide">처음이라면 계산 가이드 <ArrowUpRight size={14} aria-hidden="true" /></a>
 </div>;
}
