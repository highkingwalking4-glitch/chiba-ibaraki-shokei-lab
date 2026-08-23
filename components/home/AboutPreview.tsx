import Link from "next/link";
import { site } from "@/lib/site";

export function AboutPreview() {
  return (
    <section className="container-page py-16 md:py-20">
      <div className="grid gap-8 md:grid-cols-[auto_1fr] items-center max-w-3xl mx-auto">
        <div className="mx-auto h-24 w-24 rounded-full bg-secondary/20 flex items-center justify-center font-serif text-2xl font-bold text-primary">
          {site.representative.slice(0, 1)}
        </div>
        <div className="text-center md:text-left">
          <p className="text-xs font-bold tracking-[0.15em] text-accent mb-2">ABOUT</p>
          <h2 className="text-xl md:text-2xl font-bold text-primary">
            地域の事業を、次の世代へつなぐために。
          </h2>
          <p className="mt-4 text-[14.5px] leading-loose text-ink/85">
            地域に長く根づいたお店や企業には、数字だけでは測れない価値があります。IT・業務改善・M&A・プロジェクト推進の知見を活かし、地域事業の承継からその後の成長まで支援します。
          </p>
          <Link href="/about" className="mt-4 inline-block text-sm font-bold text-accent hover:underline">
            運営者について詳しく見る →
          </Link>
        </div>
      </div>
    </section>
  );
}
