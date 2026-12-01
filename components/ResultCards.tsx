"use client";
import { memo } from "react";
import { ArrowUpRight, ArrowDownRight, Wallet, Target, Percent, CheckCircle2, AlertCircle, Minus } from "lucide-react";
import type { CalculationResult, TrafficLightStatus } from "@/lib/calc";
import { formatCurrency, formatPercent } from "@/lib/utils";
interface ResultCardsProps { result: CalculationResult; status: TrafficLightStatus; }
function ResultCards({ result, status }: ResultCardsProps) {
 const empty = result.gmv === 0 && result.totalCosts === 0;
 const loss = result.netProfit < 0;
 const tone = empty ? "neutral" : status === "RED" ? "negative" : status === "YELLOW" ? "caution" : "positive";
 const label = empty ? "입력 대기" : status === "RED" ? "손실 주의" : status === "YELLOW" ? "마진 점검" : "수익 발생";
 const message = empty ? "판매가와 비용을 입력하면 예상 수익을 확인할 수 있어요." : status === "RED" ? "판매가를 높이거나 비용을 줄여 수익성을 확인해 보세요." : status === "YELLOW" ? "여유 마진이 적어요. 광고비와 반품 비용도 확인해 보세요." : "현재 입력 조건에서는 이익이 남습니다. 실제 정산서와도 비교해 보세요.";
 return <div className="profit-overview">
  <section className={`profit-hero ${loss ? "profit-loss" : ""}`} role="region" aria-label="순이익">
   <div className="profit-hero-top"><span>주문당 예상 순이익</span><span className={`profit-status status-${tone}`}>{empty ? <Minus size={12} /> : loss ? <ArrowDownRight size={12} /> : <ArrowUpRight size={12} />}{label}</span></div>
   <div className="profit-amount" aria-live="polite">{formatCurrency(result.netProfit)}</div>
   <p>매출에서 수수료와 모든 입력 비용을 뺀 금액</p>
   <div className="profit-hero-decoration" aria-hidden="true"><ArrowUpRight /></div>
  </section>
  <div className="profit-metrics">
   <section role="region" aria-label="정산금액"><div className="metric-label"><Wallet size={14} aria-hidden="true" />정산금액</div><strong>{formatCurrency(result.netPayout)}</strong><small>비용 차감 전</small></section>
   <section><div className="metric-label"><Percent size={14} aria-hidden="true" />실마진율</div><strong className={loss ? "value-negative" : ""}>{formatPercent(result.netMarginRate)}</strong><small>매출 대비 순이익</small></section>
   <section><div className="metric-label"><Target size={14} aria-hidden="true" />손익분기 판매가</div><strong>{result.bep === null ? "계산 불가" : formatCurrency(result.bep)}</strong><small>손실을 피하는 가격</small></section>
  </div>
  <div className={`profit-note note-${tone}`}>{loss ? <AlertCircle size={17} aria-hidden="true" /> : <CheckCircle2 size={17} aria-hidden="true" />}<p>{message}</p></div>
 </div>;
}
export default memo(ResultCards);
