import type { Metadata } from "next";
import { Gochi_Hand, LXGW_WenKai_TC } from "next/font/google";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import ApiKeyDialog from "./components/ApiKeyDialog";
import "./globals.css";

// 手寫感字體：中文用霞鶩文楷，英文與狀聲詞用 Gochi Hand
const wenkai = LXGW_WenKai_TC({
  variable: "--font-wenkai",
  weight: ["400", "700"],
  preload: false,
});

const gochi = Gochi_Hand({
  variable: "--font-gochi",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "靈感畫室 · 把今天的心情畫成一幅畫",
  description: "說說今天的心情，畫室裡的畫家會為你留下一幅畫或一則四格漫畫的題材。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${wenkai.variable} ${gochi.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <div className="flex flex-1 flex-col">{children}</div>
        <SiteFooter />
        <ApiKeyDialog />
      </body>
    </html>
  );
}
