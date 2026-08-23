import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { getAllColumns } from "@/lib/columns";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "コラム",
  description: "事業承継・廃業・引継ぎに関する読み物。地域の店舗・小規模事業者の方に向けたコラムです。",
  path: "/column",
});

export default function ColumnListPage() {
  const columns = getAllColumns();
  return (
    <>
      <PageHeader eyebrow="COLUMN" title="コラム" lead="事業承継・廃業・引継ぎに関する読み物をお届けします。" />
      <section className="container-page py-16 md:py-20 max-w-2xl mx-auto">
        <ul className="divide-y divide-line rounded-xl border border-line bg-surface">
          {columns.map((c) => (
            <li key={c.slug}>
              <Link href={`/column/${c.slug}`} className="block px-6 py-6 hover:bg-paper/60 transition-colors">
                <p className="text-xs text-muted">{c.date}</p>
                <p className="mt-1.5 font-bold text-primary">{c.title}</p>
                <p className="mt-2 text-[13.5px] text-ink/75 leading-relaxed">{c.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
