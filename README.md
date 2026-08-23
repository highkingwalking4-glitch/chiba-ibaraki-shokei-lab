# 千葉・茨城ローカル承継ラボ

千葉県北東部・茨城県南東部の事業承継相談サイト。Next.js（App Router）+ TypeScript + Tailwind CSS で構築。

## 開発

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
```

## デプロイ

Netlify を想定（`netlify.toml` 参照）。お問い合わせフォームは Netlify Forms を利用しており、
Netlify管理画面の「Forms > Notifications」で通知先メールアドレスを設定する必要があります。

## ディレクトリ構成

- `app/` — ページ（App Router）
- `components/` — UIコンポーネント
- `data/` — エリア・事例・FAQ等のコンテンツデータ
- `content/columns/` — コラム記事（MDX）
- `lib/` — サイト共通設定・SEOヘルパー
