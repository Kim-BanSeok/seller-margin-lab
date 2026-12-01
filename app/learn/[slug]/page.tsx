import { notFound } from "next/navigation";
import Link from "next/link";
import ContentPage from "@/components/ContentPage";
import { articles } from "@/lib/articles";
import { pageMetadata } from "@/lib/site";
export const dynamicParams = false;
export function generateStaticParams() { return articles.map(a => ({ slug: a.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }) {
 const a = articles.find(a => a.slug === params.slug);
 return a ? pageMetadata(a.title, a.description, "/learn/"+a.slug) : {};
}
export default function Page({ params }: { params: { slug: string } }) {
 const a = articles.find(a => a.slug === params.slug); if (!a) notFound();
 return <ContentPage title={a.title}><p>{a.description}</p>
 {a.sections.map(([title, body]) => <section key={title}><h2 className="text-xl font-semibold mb-3">{title}</h2><p>{body}</p></section>)}
 <p>예시는 부가세 추정을 제외한 조건을 별도로 명시합니다. 실제 입력에서는 본인의 조건을 사용하세요.</p>
 <nav aria-label="관련 사례" className="flex flex-col gap-3">{articles.filter(b=>b.slug!==a.slug).map(b=><Link className="text-blue-600 underline" key={b.slug} href={"/learn/"+b.slug}>{b.title}</Link>)}</nav>
 </ContentPage>;
}
