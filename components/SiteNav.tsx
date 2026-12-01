"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator } from "lucide-react";
const links = [["/", "마진 계산기"], ["/guide", "계산 가이드"], ["/learn", "활용 사례"], ["/about", "소개·문의"], ["/privacy", "개인정보처리방침"]];
export default function SiteNav() {
 const pathname=usePathname();
 return <div className="site-header-inner">
  <Link href="/" className="site-brand" aria-label="Seller Margin Lab 홈"><span className="brand-mark"><Calculator size={19} aria-hidden="true" /></span><span>seller<span className="brand-dot">.</span>margin <small>LAB</small></span></Link>
  <nav aria-label="주 메뉴" className="site-navigation">{links.map(([href,label])=><Link key={href} href={href} aria-current={(href==='/'?pathname==='/':pathname.startsWith(href))?'page':undefined}>{label}</Link>)}</nav>
 </div>;
}
