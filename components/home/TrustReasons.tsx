import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  { title: "初回相談無料", body: "まずは状況を整理するだけでも相談可能。" },
  { title: "秘密厳守", body: "事業承継を検討していることが周囲に伝わらないよう配慮。" },
  { title: "売却ありきではない", body: "親族承継・従業員承継・廃業なども含めて検討。" },
  { title: "小規模事業に対応", body: "大手M&A会社へ相談しづらい店舗・個人事業・小規模法人にも対応。" },
  { title: "承継後まで伴走", body: "事業を引き継いだ後のIT・業務改善・集客も支援。" },
];

export function TrustReasons() {
  return (
    <section className="bg-surface border-y border-line">
      <div className="container-page py-16 md:py-20">
        <SectionHeading eyebrow="WHY US" title="小さな事業だからこそ、丁寧に。" align="center" />
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-5">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-xl border border-line p-5">
              <p className="font-bold text-primary text-[14px]">{r.title}</p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-ink/80">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
