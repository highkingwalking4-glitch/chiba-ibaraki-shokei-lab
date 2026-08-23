export type CaseExample = {
  slug: string;
  title: string;
  summary: string;
  assets: string[];
  potential: string[];
  icon: "zakka" | "teishoku" | "izakaya" | "koumuten";
};

export const cases: CaseExample[] = [
  {
    slug: "zakka",
    icon: "zakka",
    title: "手芸品・雑貨の店舗",
    summary: "地域のお客様に親しまれてきた手芸品・雑貨店。",
    assets: ["屋号", "商品・在庫", "仕入先", "常連顧客", "店舗運営ノウハウ", "ワークショップ"],
    potential: ["EC販売", "SNS発信", "ワークショップ開催", "観光客向け商品", "オリジナル商品の開発"],
  },
  {
    slug: "teishokuya",
    icon: "teishoku",
    title: "地域密着の定食屋",
    summary: "地元のお客様や観光客に親しまれてきた飲食店。",
    assets: ["屋号", "レシピ", "店舗設備", "仕入先", "常連顧客", "営業ノウハウ"],
    potential: ["SNS集客", "観光客向けメニュー", "テイクアウト", "デリバリー", "地元食材の活用"],
  },
  {
    slug: "izakaya",
    icon: "izakaya",
    title: "居酒屋・小規模飲食店",
    summary: "地域の交流の場として営業してきた小規模飲食店。",
    assets: ["屋号", "店舗", "設備", "メニュー", "常連顧客", "仕入先", "運営ノウハウ"],
    potential: ["予約管理のDX", "SNS集客", "観光客対応", "地域イベントとの連携", "メニュー改善"],
  },
  {
    slug: "koumuten",
    icon: "koumuten",
    title: "地域の工務店",
    summary: "地域の住宅、店舗、修繕などを支えてきた工務店。",
    assets: ["顧客基盤", "協力業者", "施工ノウハウ", "過去案件", "地域での信用", "見積・現場管理ノウハウ"],
    potential: ["古民家再生", "空き家活用", "リフォーム", "店舗改修", "Web集客", "業務DX"],
  },
];
