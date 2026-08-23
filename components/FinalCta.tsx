import { Button } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section className="bg-primary">
      <div className="container-page py-16 md:py-20 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white">まずは無料相談から。</h2>
        <p className="mt-4 text-[15px] text-white/85 max-w-xl mx-auto leading-loose">
          まだ譲ると決めていない段階でも大丈夫です。秘密厳守で、状況の整理からお手伝いします。
        </p>
        <div className="mt-8">
          <Button href="/contact" variant="primary" className="text-base px-9 py-4">
            初回無料相談をする
          </Button>
        </div>
      </div>
    </section>
  );
}
