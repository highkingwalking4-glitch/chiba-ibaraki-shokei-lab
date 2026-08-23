import { SectionHeading } from "@/components/ui/SectionHeading";

const points = [
  "後継者がいない",
  "子どもが事業を継がない",
  "体力的に続けるのが難しくなってきた",
  "廃業するには惜しい店・技術・顧客がある",
  "常連のお客様に申し訳ない",
  "従業員や仕入先をできれば残したい",
  "周囲に知られず相談したい",
  "M&A会社に相談するほど大きな会社ではない",
  "事業に値段がつくのか分からない",
  "誰に相談すればよいか分からない",
];

export function PainPoints() {
  return (
    <section className="container-page py-16 md:py-20">
      <SectionHeading title="こんなお悩みありませんか" align="center" />
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {points.map((p) => (
          <div
            key={p}
            className="rounded-lg border border-line bg-surface p-4 text-[13px] leading-relaxed text-ink/90"
          >
            {p}
          </div>
        ))}
      </div>
      <p className="mt-8 text-center text-[15px] font-bold text-primary">
        売るかどうかを決める前に、まずは選択肢を整理するところから始められます。
      </p>
    </section>
  );
}
