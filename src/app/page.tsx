import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { MATERIALS } from "@/data/materials";
import { MaterialsCatalog } from "@/components/MaterialsCatalog";
import { StaticQrWidget } from "@/components/StaticQrWidget";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-split">
          <div className="hero-main">
            <div className="hero-kicker">
              <Sparkles size={14} /> 授業配布資料・英語学習ポータル
            </div>
            <h1>英語学習・教材保管庫</h1>
            <p>
              授業中に紹介したプロンプト集、スライド資料、復習用のガイドをいつでも開ける場所です。
              スマホやタブレットから必要な教材を選んでそのまま活用してください。
            </p>
            <div className="hero-actions">
              <Link href="/materials/ai-english-coach" className="btn btn-white">
                高1向け「AIコーチ起動プロンプト」を開く
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <StaticQrWidget variant="hero" />
        </div>
      </section>

      <MaterialsCatalog items={MATERIALS} />
    </>
  );
}
