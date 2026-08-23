import Link from "next/link";

const targets = [
  "地方で起業したい",
  "Uターン・Iターンを考えている",
  "副業から事業経営に挑戦したい",
  "飲食・観光・工芸に興味がある",
  "地域企業を引き継ぎたい",
  "既存事業を多角化したい",
  "小規模M&Aに興味がある",
];

export function BuyerPitch() {
  return (
    <section className="container-page py-16 md:py-20 grid gap-10 md:grid-cols-2 items-center">
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 order-2 md:order-1">
        {targets.map((t) => (
          <li key={t} className="flex items-start gap-2 text-[13.5px] text-ink/90">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {t}
          </li>
        ))}
      </ul>
      <div className="order-1 md:order-2">
        <p className="text-xs font-bold tracking-[0.15em] text-accent mb-2">FOR BUYERS</p>
        <h2 className="text-2xl md:text-3xl font-bold text-primary">
          地域に根ざした事業から、次の挑戦を。
        </h2>
        <p className="mt-5 text-[15px] leading-loose text-ink/90">
          ゼロから起業するだけが、事業を始める方法ではありません。地域で長く続いてきた事業には、顧客、店舗、設備、仕入先、知名度、ノウハウ、信用という資産があります。買収・承継後のIT化、業務改善、集客まで支援します。
        </p>
        <Link href="/for-buyers" className="mt-5 inline-block text-sm font-bold text-accent hover:underline">
          事業を引き継ぎたい方へ 詳しく見る →
        </Link>
      </div>
    </section>
  );
}
