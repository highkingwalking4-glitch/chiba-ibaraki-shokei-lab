import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/FaqAccordion";
import { faq } from "@/data/faq";

export function FaqPreview() {
  return (
    <section className="bg-surface border-y border-line">
      <div className="container-page py-16 md:py-20">
        <SectionHeading eyebrow="FAQ" title="よくある質問" align="center" />
        <div className="max-w-2xl mx-auto">
          <FaqAccordion items={faq.slice(0, 4)} />
          <div className="mt-6 text-center">
            <Link href="/faq" className="text-sm font-bold text-accent hover:underline">
              よくある質問をすべて見る →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
