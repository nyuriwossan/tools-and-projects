import type { Metadata } from "next";
import { pageHref } from "../site-path";
import AnnexGate from "./annex-gate";

export const metadata: Metadata = {
  title: "別室",
  description: "創作工房の別室。",
  robots: { index: false, follow: false },
  openGraph: { title: "別室", description: "創作工房の別室。", images: [] },
  twitter: { card: "summary", title: "別室", description: "創作工房の別室。", images: [] },
};

export const dynamic = "force-static";

export default function AnnexPage() {
  return (
    <main className="annex-page">
      <section className="annex-panel" aria-labelledby="annex-title">
        <p className="annex-kicker">✦ THE SECRET ANNEX</p>
        <h1 id="annex-title">創作工房の別室</h1>
        <p className="annex-notice">
          この先には成人向けの創作表現を扱うツールがあります。
          20歳未満の方はご利用をお控えください。
        </p>
        <AnnexGate />
        <a className="annex-back" href={pageHref("/creative")}>
          ← 創作工房に戻る
        </a>
      </section>
    </main>
  );
}
