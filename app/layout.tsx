import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "下島 遼也 | Portfolio",
  description: "Web開発とデザインの制作実績を紹介する就職活動用ポートフォリオ。",
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="ja"><body>{children}</body></html>;
}
