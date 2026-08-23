import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  { title: "初回無料相談", body: "現在のお悩みや状況をお聞きします。" },
  { title: "事業の棚卸し", body: "顧客、売上、商品、屋号、技術、設備などを整理。" },
  { title: "引継ぎ方法の検討", body: "親族承継、従業員承継、第三者承継などを比較。" },
  { title: "候補者探し・条件整理", body: "必要に応じて買い手・後継者候補を探す。" },
  { title: "引継ぎ・承継後支援", body: "事業の引継ぎから、IT・集客・経営改善まで支援。" },
];

export function ProcessSteps() {
  return (
    <section className="container-page py-16 md:py-20">
      <SectionHeading eyebrow="FLOW" title="まずは無料相談から。" align="center" />
      <div className="grid gap-5 md:grid-cols-5">
        {steps.map((step, i) => (
          <div key={step.title} className="relative rounded-xl border border-line bg-surface p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
              {i + 1}
            </div>
            <p className="mt-3 font-bold text-primary text-[14px]">{step.title}</p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ink/80">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
