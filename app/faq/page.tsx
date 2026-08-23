import { PageHeader } from "@/components/PageHeader";
import { FaqAccordion } from "@/components/FaqAccordion";
import { faq } from "@/data/faq";
import { faqJsonLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "よくある質問",
  description: "事業承継の無料相談に関するよくある質問。まだ決めていない方、小規模事業者の方向けのQ&Aです。",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />
      <PageHeader eyebrow="FAQ" title="よくある質問" />
      <section className="container-page py-16 md:py-20 max-w-2xl mx-auto">
        <FaqAccordion items={faq} />
      </section>
    </>
  );
}
