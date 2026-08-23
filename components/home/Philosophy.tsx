const assets = ["常連のお客様", "仕入先との関係", "長年培われた技術", "店舗の雰囲気", "地域での信用", "屋号", "レシピ", "職人のノウハウ"];

export function Philosophy() {
  return (
    <section className="bg-surface border-y border-line">
      <div className="container-page py-16 md:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary">
            失われる前に、引き継げる形へ。
          </h2>
          <p className="mt-6 text-[15px] leading-loose text-ink/90">
            地域に長く根づいた事業には、売上や利益だけでは測れない価値があります。
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
          {assets.map((a) => (
            <span key={a} className="rounded-full bg-secondary/10 px-4 py-1.5 text-xs font-bold text-secondary">
              {a}
            </span>
          ))}
        </div>

        <p className="mt-8 max-w-2xl mx-auto text-center text-[15px] leading-loose text-ink/90">
          こうした資産は、廃業すると失われてしまいます。千葉・茨城ローカル承継ラボは、「閉める」以外の選択肢として、「誰かにつなぐ」方法を一緒に考える相談窓口です。
        </p>
      </div>
    </section>
  );
}
