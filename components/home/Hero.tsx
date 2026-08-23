import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

const badges = ["初回相談無料", "秘密厳守", "売却を決めていなくても相談可能"];

export function Hero() {
  return (
    <section className="border-b border-line bg-surface">
      <div className="container-page py-16 md:py-24 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-primary leading-tight">
          地域の事業を、未来へつなぐ。
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-[15px] md:text-base leading-loose text-ink/90">
          千葉・茨城には、長く地域に愛されてきたお店、技術、商品、サービスがあります。
          <br className="hidden md:block" />
          廃業を決める前に。お店・屋号・技術・お客様・地域とのつながりを整理し、次の担い手へ引き継ぐ方法を一緒に考えます。
        </p>
        <p className="mt-4 text-sm text-muted">
          {site.areaLabel}を中心に、千葉県北東部・茨城県南東部を中心に対応。
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {badges.map((b) => (
            <span
              key={b}
              className="rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-bold text-primary"
            >
              {b}
            </span>
          ))}
        </div>

        <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
          <Button href="/contact" variant="primary" className="text-base px-9 py-4">
            初回無料相談をする
          </Button>
          <Button href="/for-sellers" variant="outline">
            事業を譲りたい方
          </Button>
          <Button href="/for-buyers" variant="outline">
            事業を引き継ぎたい方
          </Button>
        </div>
      </div>
    </section>
  );
}
