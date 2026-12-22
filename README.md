# 就職活動用ポートフォリオ

Next.js + TypeScript を使用。個性のあるカラフルなカードデザインで、作品・自己紹介・学習技術・GitHubを紹介します。

## Windowsでの起動手順
1. ZIPをすべて展開する。
2. VS Codeで展開した portfolio フォルダーを開く。
3. ターミナルを開き、次を実行する（Node.js 20.9以上推奨）。
   ```powershell
   npm install
   npm run dev
   ```
4. ターミナルに表示された Local URL（通常 http://localhost:3000）をブラウザで開く。
   PowerShellの実行ポリシーでエラーが出る場合は npm.cmd install と npm.cmd run dev を使う。
5. 終了するときは Ctrl+C。

## 編集する場所
- app/projects.ts：作品名、説明、使用技術、GitHubリンク。実際の成果や担当箇所に合わせて編集する。
- app/page.tsx：自己紹介、メインの文章、GitHubリンク、画面構成。
- app/globals.css：配色、レイアウト、スマートフォン対応。
- app/layout.tsx：ページタイトルと説明。

作品のカバーはオリジナルのCSSイラストで、実際のアプリ画面ではありません。
公開前に実際の画面画像、自己PR、制作期間、担当範囲などを確認・追加してください。
GitHubリンクは確認できているNext Salonリポジトリとアカウント名を掲載しました。連絡先は未確認のため、個人メールアドレスを掲載していません。
本番ビルドは npm run build、型チェックは npm run typecheck。
