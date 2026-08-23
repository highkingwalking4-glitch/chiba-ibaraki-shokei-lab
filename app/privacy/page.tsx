import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "プライバシーポリシー",
  description: `${site.name}における個人情報の取り扱いについて。`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="PRIVACY POLICY" title="プライバシーポリシー" />
      <section className="container-page py-16 md:py-20 max-w-2xl mx-auto text-[14.5px] leading-loose text-ink/90 space-y-8">
        <p>
          {site.name}（以下「当方」）は、お問い合わせフォームを通じてお預かりする個人情報を、以下の方針に基づき適切に取り扱います。
        </p>

        <div>
          <h2 className="font-bold text-primary mb-2">取得する個人情報</h2>
          <p>お名前、メールアドレス、電話番号、お住まい・事業所在地、相談内容など、お問い合わせフォームにご入力いただく情報。</p>
        </div>

        <div>
          <h2 className="font-bold text-primary mb-2">利用目的</h2>
          <p>いただいた個人情報は、お問い合わせ・ご相談への対応のためにのみ利用します。</p>
        </div>

        <div>
          <h2 className="font-bold text-primary mb-2">第三者提供について</h2>
          <p>
            法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供することはありません。相談内容に応じて士業等の専門家と連携する場合は、事前にご本人の同意を得たうえで必要な範囲に限り共有します。
          </p>
        </div>

        <div>
          <h2 className="font-bold text-primary mb-2">秘密の保持</h2>
          <p>事業承継に関するご相談内容は、秘密保持を徹底し、ご本人の意向に反して周囲へ開示することはありません。</p>
        </div>

        <div>
          <h2 className="font-bold text-primary mb-2">開示・訂正・削除等のご請求</h2>
          <p>ご自身の個人情報の開示・訂正・削除等をご希望の場合は、下記お問い合わせ先までご連絡ください。</p>
        </div>

        <div>
          <h2 className="font-bold text-primary mb-2">お問い合わせ窓口</h2>
          <p>
            {site.name}　代表：{site.representative}
            <br />
            メール：{site.email}
          </p>
        </div>

        <p className="text-xs text-muted">
          ※本ページは簡易的なプライバシーポリシーです。事業内容の拡大に応じて、専門家によるレビューのうえ内容を見直すことを推奨します。
        </p>
      </section>
    </>
  );
}
