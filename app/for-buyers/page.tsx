import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { ProcessSteps } from "@/components/ProcessSteps";
import { FinalCta } from "@/components/FinalCta";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "事業を引き継ぎたい方へ｜地域事業の承継という選択肢",
  description:
    "地方で起業したい方、Uターン・Iターンを考えている方へ。ゼロからの創業ではなく、地域に根ざした事業を引き継ぐという選択肢をご案内します。承継後の経営改善まで支援。",
  path: "/for-buyers",
});

const targets = [
  "地方で起業したい",
  "Uターン・Iターンを考えている",
  "副業から事業経営に挑戦したい",
  "飲食・観光・工芸に興味がある",
  "地域企業を引き継ぎたい",
  "既存事業を多角化したい",
  "小規模M&Aに興味がある",
];

const assets = ["顧客", "店舗", "設備", "仕入先", "知名度", "ノウハウ", "信用"];

export default function ForBuyersPage() {
  return (
    <>
      <PageHeader
        eyebrow="FOR BUYERS"
        title="地域に根ざした事業から、次の挑戦を。"
        lead="ゼロから起業するだけが、事業を始める方法ではありません。地域で長く続いてきた事業を引き継ぎ、自分なりの新しい価値を加えることで、地域事業を次の形へ育てることができます。"
      />

      <section className="container-page py-16 md:py-20 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-primary">既存事業が持つ資産</h2>
          <p className="mt-4 text-[14.5px] leading-loose text-ink/85">
            地域で長く続いてきた事業には、ゼロからの創業では作れない資産があります。
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {assets.map((a) => (
              <li key={a} className="rounded-full bg-secondary/10 px-4 py-1.5 text-xs font-bold text-secondary">
                {a}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold text-primary">こんな方に</h2>
          <ul className="mt-4 space-y-2.5">
            {targets.map((t) => (
              <li key={t} className="flex items-start gap-2 text-[14px] text-ink/90">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface border-y border-line">
        <div className="container-page py-16 md:py-20 text-center max-w-2xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-primary">
            承継後の成長までサポートします
          </h2>
          <p className="mt-4 text-[14.5px] leading-loose text-ink/85">
            買収・承継はゴールではなくスタートです。IT化、業務改善、SNS、Webサイト、ECなど、承継後の集客・経営改善まであわせて支援します。
          </p>
        </div>
      </section>

      <ProcessSteps />

      <section className="container-page pb-16 md:pb-20 text-center">
        <Button href="/contact" variant="primary" className="text-base px-9 py-4">
          引き継げる事業について相談する
        </Button>
      </section>

      <FinalCta />
    </>
  );
}
