import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { areas } from "@/data/areas";

export function AreaPreview() {
  return (
    <section className="bg-surface border-y border-line">
      <div className="container-page py-16 md:py-20">
        <SectionHeading
          eyebrow="AREA"
          title="千葉県北東部・茨城県南東部を中心に対応"
          lead="成田・香取・佐原・銚子・旭・鹿嶋・神栖・潮来・稲敷など、北総・水郷・鹿行エリアを中心に、地域に根ざした小規模事業の承継を支援します。"
          align="center"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {areas.map((area) => (
            <Link
              key={area.slug}
              href={`/area/${area.slug}`}
              className="rounded-lg border border-line bg-paper px-4 py-4 text-center hover:border-primary transition-colors"
            >
              <p className="text-[11px] text-muted">{area.prefecture}</p>
              <p className="mt-1 text-sm font-bold text-primary">{area.name}</p>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/area" className="text-sm font-bold text-accent hover:underline">
            対象エリアを詳しく見る →
          </Link>
        </div>
      </div>
    </section>
  );
}
