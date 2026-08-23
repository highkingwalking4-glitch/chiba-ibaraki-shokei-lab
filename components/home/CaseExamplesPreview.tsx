import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseCard } from "@/components/CaseCard";
import { Button } from "@/components/ui/Button";
import { cases } from "@/data/cases";

export function CaseExamplesPreview() {
  return (
    <section className="container-page py-16 md:py-20">
      <SectionHeading
        eyebrow="CASE"
        title="このような地域事業の引継ぎを支援します"
        lead="地域には、まだ次の担い手につながっていない魅力的な小規模事業があります。"
        align="center"
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cases.map((item) => (
          <CaseCard key={item.slug} item={item} />
        ))}
      </div>
      <p className="mt-8 text-xs leading-relaxed text-muted max-w-2xl mx-auto text-center">
        ※掲載内容は事業承継案件の一例です。すべてが現在募集中の実在案件という意味ではありません。実際の紹介可否・詳細条件については、個別相談および秘密保持のうえでご案内します。
      </p>
      <div className="mt-8 text-center">
        <Button href="/cases" variant="outline">
          引き継げる事業について相談する
        </Button>
      </div>
    </section>
  );
}
