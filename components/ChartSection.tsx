"use client";
import { BarChart3 } from "lucide-react";
import type { CalculationResult } from "@/lib/calc";
import { formatCurrency } from "@/lib/utils";
interface ChartSectionProps { result: CalculationResult; salePrice: number; }
export default function ChartSection({ result, salePrice }: ChartSectionProps) {
 const rows = [
  { name: "총 매출", amount: result.gmv, color: "var(--accent)" },
  { name: "원가·운영비", amount: result.totalCosts, color: "#6b8190" },
  { name: "플랫폼 수수료", amount: result.totalFees, color: "#a1b4c1" },
  { name: "추정 부가세", amount: result.vat, color: "#c2cfd6" },
 ];
 const maximum = Math.max(1, ...rows.map(row => row.amount));
 return <section className="calc-panel cost-visual" aria-label="매출 및 비용 비교">
  <div className="panel-heading"><h3><BarChart3 size={17} aria-hidden="true" />비용 한눈에 보기</h3><span className="panel-badge">주문 1건</span></div>
  {salePrice === 0 ? <p className="chart-empty">판매가를 입력하면 매출과 비용을 비교할 수 있어요.</p> : <>
   <div className="cost-bars">{rows.map(row => <div key={row.name} className="cost-row"><div><span>{row.name}</span><strong>{formatCurrency(row.amount)}</strong></div><div className="cost-track" aria-hidden="true"><span style={{ width: `${row.amount / maximum * 100}%`, backgroundColor: row.color }} /></div></div>)}</div>
   <p className="chart-caption">원가·운영비에는 배송비, 포장비, 광고비, 기타 비용과 기대 반품 비용이 포함됩니다.</p>
  </>}
 </section>;
}
