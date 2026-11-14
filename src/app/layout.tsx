import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "英語学習・教材保管庫",
  description:
    "授業で配布するプロンプト集・スライド・学習ガイドをまとめた英語教材アーカイブです。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true">
                <BookOpen size={18} />
              </span>
              <span>英語学習・教材保管庫</span>
            </Link>
            <nav className="header-nav">
              <Link href="/" className="nav-link hide-mobile">
                教材一覧
              </Link>
              <Link href="/materials/ai-english-coach" className="btn btn-primary" style={{ padding: "7px 14px", fontSize: "13.5px" }}>
                AIコーチプロンプト
              </Link>
            </nav>
          </div>
        </header>

        <main className="container">{children}</main>

        <footer className="site-footer">
          英語学習・教材保管庫 — 授業配布資料・学習サポートアーカイブ
        </footer>
      </body>
    </html>
  );
}
