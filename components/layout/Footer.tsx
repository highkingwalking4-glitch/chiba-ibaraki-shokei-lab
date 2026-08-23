import Link from "next/link";
import { site } from "@/lib/site";

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "ご相談内容から探す",
    links: [
      { href: "/for-sellers", label: "事業を譲りたい方へ" },
      { href: "/for-buyers", label: "事業を引き継ぎたい方へ" },
      { href: "/cases", label: "紹介可能な事業の例" },
      { href: "/contact", label: "初回無料相談" },
    ],
  },
  {
    title: "サイト情報",
    links: [
      { href: "/area", label: "対象エリア" },
      { href: "/faq", label: "よくある質問" },
      { href: "/column", label: "コラム" },
      { href: "/about", label: "運営者について" },
    ],
  },
  {
    title: "規約等",
    links: [{ href: "/privacy", label: "プライバシーポリシー" }],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="font-serif text-lg font-bold text-primary">{site.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted max-w-xs">
              {site.areaLabelShort}を中心に、地域の事業承継・後継者探しをサポートしています。
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-bold tracking-wide text-muted mb-3">{col.title}</p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-ink/85 hover:text-accent">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-6 text-xs text-muted">
          <p>{site.name}／代表：{site.representative}</p>
          <p className="mt-1">&copy; {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
