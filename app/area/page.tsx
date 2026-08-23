import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { areas } from "@/data/areas";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "対象エリア",
  description:
    "成田市・香取市（佐原）・銚子市・旭市・匝瑳市・鹿嶋市・神栖市・潮来市・稲敷市など、千葉県北東部・茨城県南東部を中心に事業承継の相談・支援を行っています。",
  path: "/area",
});

export default function AreaListPage() {
  return (
    <>
      <PageHeader
        eyebrow="AREA"
        title="千葉県北東部・茨城県南東部を中心に対応"
        lead="成田・香取・佐原・銚子・旭・鹿嶋・神栖・潮来・稲敷など、北総・水郷・鹿行エリアを中心に、地域に根ざした小規模事業の承継を支援します。エリア名をクリックすると、地域ごとの産業や事業承継の課題をご覧いただけます。"
      />

      <section className="container-page py-16 md:py-20">
        {(["千葉県", "茨城県"] as const).map((pref) => (
          <div key={pref} className="mb-12 last:mb-0">
            <h2 className="text-lg font-bold text-primary mb-5">{pref}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {areas
                .filter((a) => a.prefecture === pref)
                .map((area) => (
                  <Link
                    key={area.slug}
                    href={`/area/${area.slug}`}
                    className="rounded-xl border border-line bg-surface p-5 hover:border-primary transition-colors"
                  >
                    <p className="font-bold text-primary">{area.name}</p>
                    <p className="mt-2 text-[12.5px] text-muted line-clamp-2">{area.industries[0]}</p>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
