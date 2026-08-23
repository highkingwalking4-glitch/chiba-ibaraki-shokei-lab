import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-page py-24 md:py-32 text-center max-w-lg mx-auto">
      <p className="text-xs font-bold tracking-[0.15em] text-accent mb-3">404</p>
      <h1 className="text-2xl md:text-3xl font-bold text-primary">
        ページが見つかりませんでした
      </h1>
      <p className="mt-6 text-[15px] leading-loose text-ink/85">
        お探しのページは移動または削除された可能性があります。トップページから他のページをお探しください。
      </p>
      <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3">
        <Button href="/" variant="primary">
          トップページへ戻る
        </Button>
        <Button href="/contact" variant="outline">
          お問い合わせ
        </Button>
      </div>
    </section>
  );
}
