import { SectionHeading } from "@/components/ui/SectionHeading";

const services = [
  {
    title: "事業の棚卸し",
    body: "売上だけではなく、顧客、屋号、店舗、商品、仕入先、技術、設備、在庫、SNS、Webサイト、地域での信用など、引き継げる資産を整理します。",
  },
  {
    title: "引継ぎ方法の検討",
    body: "親族内承継、従業員承継、第三者承継、事業譲渡、株式譲渡、業務提携、段階的な引退などから最適な方法を整理します。",
  },
  {
    title: "後継者・買い手探し",
    body: "地域内だけではなく、都市部の会社員、起業希望者、移住希望者、地域企業、既存事業者などにも候補を広げます。",
  },
  {
    title: "事業価値の見える化",
    body: "買い手が理解できるよう、事業概要、強み、顧客、収益、引継ぎ資産、将来性を整理します。",
  },
  {
    title: "承継後の成長支援",
    body: "承継後も、IT化、DX、業務改善、SNS、Webサイト、EC、集客、経営管理などを支援します。",
  },
];

export function Services() {
  return (
    <section className="bg-surface border-y border-line">
      <div className="container-page py-16 md:py-20">
        <SectionHeading eyebrow="SERVICE" title="ローカル承継ラボでできること" align="center" />
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <div key={s.title} className="rounded-xl border border-line p-6">
              <p className="text-xs font-bold text-secondary">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-2 font-bold text-primary">{s.title}</p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ink/85">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
