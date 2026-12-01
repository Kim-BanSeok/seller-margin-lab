import Link from "next/link";
export default function ContentPage({ title, children }: { title: string; children: React.ReactNode }) {
 return <article className="mx-auto max-w-3xl px-4 py-10 text-gray-800 dark:text-gray-100 space-y-6 leading-8 break-words">
  <h1 className="text-2xl font-bold">{title}</h1>{children}
  <p><Link className="text-blue-600 underline" href="/">계산기로 돌아가기</Link></p>
 </article>;
}
