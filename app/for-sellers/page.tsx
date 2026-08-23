import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { ProcessSteps } from "@/components/ProcessSteps";
import { FinalCta } from "@/components/FinalCta";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "事業を譲りたい方へ｜後継者不在の相談も無料",
  description:
    "後継者不在、廃業を検討している事業者の方へ。売却を決めていなくても、小さな店舗・個人事業でも相談できます。秘密厳守・初回相談無料。",
  path: "/for-sellers",
});

const worries = [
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

const assurances = [
  { title: "初回相談無料", body: "まずは状況を整理するだけでも相談可能。" },
  { title: "秘密厳守", body: "事業承継を検討していることが周囲に伝わらないよう配慮。" },
  { title: "無理に売却を勧めない", body: "親族内承継・従業員承継・廃業なども含めて選択肢を検討。" },
  { title: "小規模事業に対応", body: "個人事業、飲食店、小売店、工務店などの小規模事業も対象。" },
  { title: "匿名での初期相談可能", body: "屋号や詳細は段階的に開示すれば構いません。" },
  { title: "必要に応じて専門家と連携", body: "士業など必要な専門家と連携して進めます。" },
];

export default function ForSellersPage() {
  return (
    <>
      <PageHeader
        eyebrow="FOR SELLERS"
        title="廃業の前に、引き継ぐ選択肢を。"
        lead="長く続けてきた事業には、数字だけでは見えない価値があります。店舗、屋号、常連のお客様、仕入先、商品、技術、従業員、地域との関係性。それらを整理し、次の担い手につなぐ方法を一緒に考えます。"
      />

      <section className="container-page py-16 md:py-20">
        <h2 className="text-xl md:text-2xl font-bold text-primary text-center">
          こんなお悩みはありませんか
        </h2>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-3">
          {worries.map((w) => (
            <div key={w} className="rounded-lg border border-line bg-surface p-4 text-[13px] leading-relaxed text-ink/90">
              {w}
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-[15px] font-bold text-primary">
          今すぐ売ると決めていなくても大丈夫です。まずは選択肢を整理するところから始められます。
        </p>
      </section>

      <section className="bg-surface border-y border-line">
        <div className="container-page py-16 md:py-20">
          <h2 className="text-xl md:text-2xl font-bold text-primary text-center">
            安心して相談いただける理由
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
            {assurances.map((a) => (
              <div key={a.title} className="rounded-xl border border-line p-6">
                <p className="font-bold text-primary">{a.title}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink/80">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps />

      <section className="container-page pb-16 md:pb-20 text-center">
        <Button href="/contact" variant="primary" className="text-base px-9 py-4">
          まずは無料で相談する
        </Button>
      </section>

      <FinalCta />
    </>
  );
}
