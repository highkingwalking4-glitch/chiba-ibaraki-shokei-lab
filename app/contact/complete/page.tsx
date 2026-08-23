import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "送信完了",
  description: "お問い合わせを受け付けました。",
  path: "/contact/complete",
});

export default function ContactCompletePage() {
  return (
    <section className="container-page py-24 md:py-32 text-center max-w-lg mx-auto">
      <p className="text-xs font-bold tracking-[0.15em] text-accent mb-3">THANK YOU</p>
      <h1 className="text-2xl md:text-3xl font-bold text-primary">
        お問い合わせありがとうございます
      </h1>
      <p className="mt-6 text-[15px] leading-loose text-ink/85">
        内容を確認のうえ、担当より折り返しご連絡いたします。今しばらくお待ちください。
      </p>
      <div className="mt-10">
        <Button href="/" variant="outline">
          トップページへ戻る
        </Button>
      </div>
    </section>
  );
}
