import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "初回無料相談のお申し込み",
  description: "事業を譲りたい方、引き継ぎたい方、まだ決めていない方も。初回相談無料・秘密厳守でお伺いします。",
  path: "/contact",
});

const radioClass =
  "inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[13.5px] text-ink/90 has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:checked]:text-primary";

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="CONTACT" title="初回無料相談のお申し込み" />

      <section className="container-page py-16 md:py-20 max-w-2xl mx-auto">
        <p className="rounded-lg bg-primary/5 border border-primary/20 px-5 py-4 text-[14px] leading-relaxed text-primary font-bold text-center">
          まだ譲ると決めていない段階でも大丈夫です。初回相談は無料です。
        </p>

        <form
          name="contact"
          method="POST"
          action="/contact/complete"
          data-netlify="true"
          netlify-honeypot="bot-field"
          className="mt-8 space-y-6"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="hidden">
            <label>
              入力しないでください
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-[13px] font-bold text-ink/85">お名前 <em className="text-accent not-italic">必須</em></span>
              <input
                type="text"
                name="name"
                required
                autoComplete="name"
                className="mt-1.5 w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-[14.5px] outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="text-[13px] font-bold text-ink/85">メールアドレス <em className="text-accent not-italic">必須</em></span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                className="mt-1.5 w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-[14.5px] outline-none focus:border-primary"
              />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-[13px] font-bold text-ink/85">電話番号</span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                className="mt-1.5 w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-[14.5px] outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="text-[13px] font-bold text-ink/85">お住まい・事業所在地</span>
              <input
                type="text"
                name="location"
                placeholder="例：千葉県香取市"
                className="mt-1.5 w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-[14.5px] outline-none focus:border-primary"
              />
            </label>
          </div>

          <fieldset>
            <legend className="text-[13px] font-bold text-ink/85 mb-2">相談区分 <em className="text-accent not-italic">必須</em></legend>
            <div className="flex flex-wrap gap-2.5">
              {["事業を譲りたい", "事業を引き継ぎたい", "まだ分からない", "その他"].map((v, i) => (
                <label key={v} className={radioClass}>
                  <input type="radio" name="topic" value={v} required defaultChecked={i === 0} className="accent-primary" />
                  {v}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block">
            <span className="text-[13px] font-bold text-ink/85">業種</span>
            <input
              type="text"
              name="industry"
              placeholder="例：飲食店、雑貨店、工務店 など"
              className="mt-1.5 w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-[14.5px] outline-none focus:border-primary"
            />
          </label>

          <label className="block">
            <span className="text-[13px] font-bold text-ink/85">相談内容 <em className="text-accent not-italic">必須</em></span>
            <textarea
              name="message"
              required
              rows={6}
              className="mt-1.5 w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-[14.5px] outline-none focus:border-primary"
            />
          </label>

          <fieldset>
            <legend className="text-[13px] font-bold text-ink/85 mb-2">希望連絡方法</legend>
            <div className="flex flex-wrap gap-2.5">
              {["メール", "電話"].map((v, i) => (
                <label key={v} className={radioClass}>
                  <input type="radio" name="contact_method" value={v} defaultChecked={i === 0} className="accent-primary" />
                  {v}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="flex items-start gap-2.5 text-[13.5px] text-ink/85">
            <input type="checkbox" name="privacy_agree" required className="mt-1 accent-primary" />
            <span>
              <a href="/privacy" className="text-accent underline">プライバシーポリシー</a>
              に同意する <em className="text-accent not-italic">必須</em>
            </span>
          </label>

          <button
            type="submit"
            className="w-full rounded-lg bg-accent py-3.5 text-[15px] font-bold text-white hover:bg-accent-dark transition-colors"
          >
            送信する
          </button>
        </form>
      </section>
    </>
  );
}
