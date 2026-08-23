import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { JsonLd, organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "運営者について",
  description: "千葉・茨城ローカル承継ラボの運営方針と代表プロフィール。地域事業の承継からその後の成長まで支援します。",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <PageHeader eyebrow="ABOUT" title="地域の事業を、次の世代へつなぐために。" />

      <section className="container-page py-16 md:py-20 max-w-2xl mx-auto">
        <p className="text-[15px] leading-loose text-ink/90">
          地域に長く根づいたお店や企業には、数字だけでは測れない価値があります。
        </p>
        <p className="mt-5 text-[15px] leading-loose text-ink/90">
          一方で、後継者不足や経営者の高齢化により、地域に必要とされている事業が廃業してしまうケースもあります。
        </p>
        <p className="mt-5 text-[15px] leading-loose text-ink/90">
          千葉・茨城ローカル承継ラボでは、IT・業務改善・M&A・プロジェクト推進の知見を活かし、地域事業の承継からその後の成長まで支援します。
        </p>

        <div className="mt-12 flex items-center gap-5 rounded-xl border border-line bg-surface p-6">
          <div className="h-16 w-16 shrink-0 rounded-full bg-secondary/20 flex items-center justify-center font-serif text-xl font-bold text-primary">
            {site.representative.slice(0, 1)}
          </div>
          <div>
            <p className="font-bold text-primary">{site.representative}</p>
            <p className="text-sm text-muted">{site.name} 代表</p>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-line bg-surface p-6 text-sm text-ink/85">
          <dl className="space-y-3">
            <div className="flex gap-4">
              <dt className="w-24 shrink-0 text-muted">屋号</dt>
              <dd>{site.name}</dd>
            </div>
            <div className="flex gap-4">
              <dt className="w-24 shrink-0 text-muted">代表</dt>
              <dd>{site.representative}</dd>
            </div>
            <div className="flex gap-4">
              <dt className="w-24 shrink-0 text-muted">対応エリア</dt>
              <dd>{site.areaLabel}</dd>
            </div>
            <div className="flex gap-4">
              <dt className="w-24 shrink-0 text-muted">連絡先</dt>
              <dd>{site.email}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-12 text-center">
          <Button href="/contact" variant="primary">
            初回無料相談をする
          </Button>
        </div>
      </section>
    </>
  );
}
