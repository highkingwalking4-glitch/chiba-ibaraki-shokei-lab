import Link from "next/link";

export function AudienceEntry() {
  return (
    <section className="container-page py-16 md:py-20">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-surface p-8 flex flex-col">
          <p className="text-lg font-bold text-primary font-serif">
            今すぐ売ると決めていなくても大丈夫です。
          </p>
          <p className="mt-4 text-[15px] leading-loose text-ink/90 flex-1">
            後継者がいない。体力的に続けることが難しくなってきた。でも、お店や技術、常連のお客様をなくしてしまうのは惜しい。そのような段階からご相談いただけます。
          </p>
          <Link href="/for-sellers" className="mt-6 text-sm font-bold text-accent hover:underline">
            事業承継について相談する →
          </Link>
        </div>

        <div className="rounded-xl border border-line bg-surface p-8 flex flex-col">
          <p className="text-lg font-bold text-primary font-serif">
            ゼロから始めるより、地域に根ざした事業を引き継ぐ。
          </p>
          <p className="mt-4 text-[15px] leading-loose text-ink/90 flex-1">
            既存の店舗、顧客、仕入先、屋号、技術、地域との関係を引き継ぐことで、ゼロからの創業とは違う形で事業を始めることができます。
          </p>
          <Link href="/for-buyers" className="mt-6 text-sm font-bold text-accent hover:underline">
            引き継げる事業について相談する →
          </Link>
        </div>
      </div>
    </section>
  );
}
