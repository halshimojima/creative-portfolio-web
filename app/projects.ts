export type Project = {
  id: string;
  name: string;
  subtitle: string;
  category: "Webアプリ" | "Webデザイン";
  theme: string;
  tools: string[];
  summary: string;
  goal: string;
  highlights: string[];
  github?: string;
demo?: string;
  target?: string;
  reflection?: string;
};

export const projects: Project[]=[
 {id:"ai",name:"AI Select",subtitle:"診断型ECサイト",category:"Webアプリ",theme:"lavender",demo: "/demos/ai-select/index.html",tools:["React","Python","FastAPI"],summary:"ユーザーの回答からおすすめの商品を提案するECサイト。商品検索から模擬購入までの体験を設計。",goal:"商品選びで迷うユーザーが、自分に合った商品を見つけやすくすること。",target:"30～40代の男女",highlights:["商品一覧の検索・カテゴリ絞り込みと詳細表示","診断フォームとFastAPIの連携、推薦結果のスコア表示","カートから模擬購入完了までの画面遷移"]},
 {id:"career",name:"IT Career Check",demo: "/demos/career/index.html",subtitle:"IT職業適性診断",category:"Webアプリ",theme:"green",tools:["Next.js","TypeScript"],summary:"質問への回答を通じてIT業界の職種を考えるきっかけを提供する診断アプリ。",goal:"IT業界に興味がある人が、職種選びのヒントを得ること。",target:"20代男性",highlights:["Next.jsでのアプリケーション制作","質問に回答し診断結果を確認する一連の操作"]},
 {id:"salon",name:"Next Salon",demo: "/demos/next-salon/index.html",subtitle:"店舗・予約システム",category:"Webアプリ",theme:"peach",tools:["Next.js","TypeScript","API"],summary:"店舗一覧や予約画面を備えたサロン向けWebアプリ。",goal:"店舗情報を確認し、予約関連の画面へスムーズに移動できること。",target:"20代女性",highlights:["App Routerを使った画面構成","APIから取得した店舗データの一覧表示","GitHubを使ったソースコード管理"],github:"https://github.com/halshimojima/next-salon-2026"},
 {id:"just",name:"Just Once",subtitle:"1日1回投稿するSNS",category:"Webアプリ",theme:"sky",tools:["React","Express","MySQL"],summary:"1日1回の投稿をテーマにしたSNS。React化とバックエンド連携に取り組んだ作品。",goal:"気軽に日々の記録を共有するSNSを作ること。",target:"20代女性",highlights:["Reactの画面構成","ExpressのAPIとの連携に取り組み","ユーザーや投稿データの管理を学習"]},
 {id:"haru",name:"Haru Kindergarten",subtitle:"幼稚園Webサイト",category:"Webデザイン",theme:"yellow",tools:["Figma","HTML","CSS"],demo: "/demos/haru/index.html",summary:"園の特色や保育内容、入園案内などを伝える幼稚園サイトのデザイン制作。",goal:"保護者が知りたい情報を見つけやすくし、園の雰囲気を伝えること。",target:"30～40代主婦",highlights:["ワイヤーフレームからデザインカンプへの制作","ページの情報整理とコーディング"]},
 {id:"hal",name:"HAL Tokyo LP",subtitle:"入学者集客ランディングページ",demo: "/demos/hal-lp.pdf",category:"Webデザイン",theme:"pink",tools:["Figma"],summary:"学校の魅力を伝えるためのランディングページのデザイン案。",goal:"入学を検討している人に向け、学校への興味を持ってもらうこと。",target:"10代男女",highlights:["未来的なデザインコンセプト","背景画像と文字の見せ方、情報の優先順位を意識したデザイン"]},
];
export const skills = [
 {name:"Frontend",items:["React","Next.js","TypeScript","JavaScript","HTML / CSS"]},
 {name:"Backend",items:["PHP","Python","FastAPI","Express","MySQL"]},
 {name:"Design & Tools",items:["Figma","Git / GitHub","VS Code"]}
];
