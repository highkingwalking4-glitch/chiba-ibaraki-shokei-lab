import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { areas, getAreaBySlug } from "@/data/areas";
import { breadcrumbJsonLd, JsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return {};
  const title = `${area.name}の事業承継相談`;
  return {
    title,
    description: area.metaDescription,
    alternates: { canonical: `/area/${area.slug}` },
    openGraph: { title, description: area.metaDescription, url: `/area/${area.slug}` },
  };
}

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const others = areas.filter((a) => a.slug !== area.slug);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "トップ", path: "/" },
          { name: "対象エリア", path: "/area" },
          { name: area.name, path: `/area/${area.slug}` },
        ])}
      />

      <div className="border-b border-line bg-surface">
        <div className="container-page py-10 md:py-14">
          <Breadcrumb
            items={[
              { name: "トップ", href: "/" },
              { name: "対象エリア", href: "/area" },
              { name: area.name },
            ]}
          />
          <p className="mt-4 text-xs font-bold tracking-[0.15em] text-accent">
            {area.prefecture} / {area.reading}
          </p>
          <h1 className="mt-2 text-2xl md:text-3xl font-bold text-primary">
            {area.name}の事業承継相談
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-loose text-ink/85">{area.intro}</p>
        </div>
      </div>

      <section className="container-page py-14 md:py-16 grid gap-10 md:grid-cols-3">
        <div>
          <h2 className="font-bold text-primary mb-4">この地域の主な産業</h2>
          <ul className="space-y-2">
            {area.industries.map((item) => (
              <li key={item} className="text-[14px] leading-relaxed text-ink/85 flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-bold text-primary mb-4">この地域の事業承継課題</h2>
          <ul className="space-y-2">
            {area.challenges.map((item) => (
              <li key={item} className="text-[14px] leading-relaxed text-ink/85 flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-bold text-primary mb-4">想定される引継ぎ事業例</h2>
          <ul className="space-y-2">
            {area.opportunities.map((item) => (
              <li key={item} className="text-[14px] leading-relaxed text-ink/85 flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface border-y border-line">
        <div className="container-page py-14 md:py-16 text-center">
          <p className="text-[15px] text-ink/85 mb-6">
            {area.name}での事業承継・引継ぎについて、まずは無料相談から始めませんか。
          </p>
          <Button href="/contact" variant="primary">
            この地域の事業について相談する
          </Button>
        </div>
      </section>

      <section className="container-page py-14 md:py-16">
        <h2 className="font-bold text-primary mb-5 text-center">他の対象エリア</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {others.map((a) => (
            <Link
              key={a.slug}
              href={`/area/${a.slug}`}
              className="rounded-lg border border-line bg-surface px-4 py-3 text-center text-sm font-bold text-primary hover:border-primary"
            >
              {a.name}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
