import { PageHeader } from "@/components/PageHeader";
import { CaseCard } from "@/components/CaseCard";
import { Button } from "@/components/ui/Button";
import { cases } from "@/data/cases";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "紹介可能な事業の例",
  description:
    "雑貨店、定食屋、居酒屋、工務店など、千葉・茨城で引継ぎを支援する地域事業の一例をご紹介します。実際の紹介可否は個別相談のうえご案内します。",
  path: "/cases",
});

export default function CasesPage() {
  return (
    <>
      <PageHeader
        eyebrow="CASE"
        title="このような地域事業の引継ぎを支援します"
        lead="地域には、まだ次の担い手につながっていない魅力的な小規模事業があります。"
      />

      <section className="container-page py-16 md:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cases.map((item) => (
            <CaseCard key={item.slug} item={item} />
          ))}
        </div>

        <p className="mt-10 text-xs leading-relaxed text-muted max-w-2xl mx-auto text-center">
          ※掲載内容は事業承継案件の一例です。すべてが現在募集中の実在案件という意味ではありません。実際の紹介可否・詳細条件については、個別相談および秘密保持のうえでご案内します。
        </p>

        <div className="mt-10 text-center">
          <Button href="/contact" variant="primary">
            引き継げる事業について相談する
          </Button>
        </div>
      </section>
    </>
  );
}
