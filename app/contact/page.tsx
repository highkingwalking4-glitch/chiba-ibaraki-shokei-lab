import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "初回無料相談のお申し込み",
  description: "事業を譲りたい方、引き継ぎたい方、まだ決めていない方も。初回相談無料・秘密厳守でお伺いします。",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="CONTACT" title="初回無料相談のお申し込み" />

      <section className="container-page py-16 md:py-20 max-w-2xl mx-auto">
        <p className="rounded-lg bg-primary/5 border border-primary/20 px-5 py-4 text-[14px] leading-relaxed text-primary font-bold text-center">
          まだ譲ると決めていない段階でも大丈夫です。初回相談は無料です。
        </p>

        <ContactForm />
      </section>
    </>
  );
}
