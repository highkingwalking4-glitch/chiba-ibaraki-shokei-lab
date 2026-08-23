import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { getAllColumns, getColumnSource } from "@/lib/columns";
import { breadcrumbJsonLd, JsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return getAllColumns().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const source = getColumnSource(slug);
  if (!source) return {};
  return {
    title: source.meta.title,
    description: source.meta.description,
    alternates: { canonical: `/column/${slug}` },
    openGraph: { title: source.meta.title, description: source.meta.description, url: `/column/${slug}` },
  };
}

const mdxComponents = {
  h2: (props: React.ComponentProps<"h2">) => (
    <h2 className="mt-10 mb-4 text-xl font-bold text-primary" {...props} />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p className="mt-4 text-[15px] leading-loose text-ink/90" {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul className="mt-4 space-y-2 list-disc pl-5 text-[15px] leading-relaxed text-ink/90" {...props} />
  ),
};

export default async function ColumnDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const source = getColumnSource(slug);
  if (!source) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "トップ", path: "/" },
          { name: "コラム", path: "/column" },
          { name: source.meta.title, path: `/column/${slug}` },
        ])}
      />
      <div className="border-b border-line bg-surface">
        <div className="container-page py-10 md:py-14 max-w-2xl mx-auto">
          <Breadcrumb
            items={[
              { name: "トップ", href: "/" },
              { name: "コラム", href: "/column" },
              { name: source.meta.title },
            ]}
          />
          <p className="mt-4 text-xs text-muted">{source.meta.date}</p>
          <h1 className="mt-2 text-2xl md:text-3xl font-bold text-primary">{source.meta.title}</h1>
        </div>
      </div>

      <article className="container-page py-14 md:py-16 max-w-2xl mx-auto">
        <MDXRemote source={source.content} components={mdxComponents} />

        <div className="mt-14 text-center border-t border-line pt-10">
          <p className="text-[14.5px] text-ink/85 mb-5">事業承継について、まずは無料相談から。</p>
          <Button href="/contact" variant="primary">
            初回無料相談をする
          </Button>
        </div>
      </article>
    </>
  );
}
