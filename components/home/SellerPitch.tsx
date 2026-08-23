import Link from "next/link";

const reasons = [
  "初回相談無料",
  "秘密厳守",
  "匿名での初期相談可能",
  "無理に売却を勧めない",
  "売却を決めていなくても相談可能",
  "小規模な店舗・個人事業でも相談可能",
  "必要に応じて士業や専門家と連携",
];

export function SellerPitch() {
  return (
    <section className="bg-surface border-y border-line">
      <div className="container-page py-16 md:py-20 grid gap-10 md:grid-cols-2 items-center">
        <div>
          <p className="text-xs font-bold tracking-[0.15em] text-accent mb-2">FOR SELLERS</p>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">
            廃業の前に、引き継ぐ選択肢を。
          </h2>
          <p className="mt-5 text-[15px] leading-loose text-ink/90">
            長く続けてきた事業には、数字だけでは見えない価値があります。店舗、屋号、常連のお客様、仕入先、商品、技術、従業員、地域との関係性。それらを整理し、次の担い手につなぐ方法を一緒に考えます。
          </p>
          <Link href="/for-sellers" className="mt-5 inline-block text-sm font-bold text-accent hover:underline">
            事業を譲りたい方へ 詳しく見る →
          </Link>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {reasons.map((r) => (
            <li key={r} className="flex items-start gap-2 text-[13.5px] text-ink/90">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {r}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
