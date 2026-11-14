"use client";

import { useState } from "react";
import { Download, Maximize2, X } from "lucide-react";

interface StaticQrWidgetProps {
  variant?: "hero" | "banner";
}

export function StaticQrWidget({ variant = "hero" }: StaticQrWidgetProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {variant === "hero" ? (
        <div className="hero-qr-card">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="hero-qr-btn"
            aria-label="共有用QRコードを拡大表示"
          >
            <img
              src="/images/share-qr.png"
              alt="教材保管庫の共有用QRコード"
              width={116}
              height={116}
              className="hero-qr-img"
            />
            <span className="hero-qr-caption">
              <Maximize2 size={13} />
              タップで拡大
            </span>
          </button>
          <a
            href="/images/share-qr.png"
            download="classes-share-qr.png"
            className="hero-qr-dl"
          >
            <Download size={13} />
            画像を保存
          </a>
        </div>
      ) : (
        <section className="share-banner" aria-label="共有用QRコード">
          <div className="share-banner-text">
            <span className="badge badge-blue">SHARE</span>
            <h3>スマホで開く・友だちと共有する</h3>
            <p>
              下のQRコードをカメラで読み取ると教材保管庫をそのまま開けます。教室のスクリーンに拡大表示したり、画像として保存したりすることもできます。
            </p>
            <div className="share-banner-actions">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="btn btn-primary"
              >
                <Maximize2 size={16} />
                QRを大きく表示
              </button>
              <a
                href="/images/share-qr.png"
                download="classes-share-qr.png"
                className="btn btn-outline"
              >
                <Download size={16} />
                QR画像を保存
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="share-banner-qr"
            aria-label="QRコードを拡大表示"
          >
            <img
              src="/images/share-qr.png"
              alt="教材保管庫の共有用QRコード"
              width={140}
              height={140}
            />
          </button>
        </section>
      )}

      {open && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="共有用QRコード拡大表示"
          onClick={() => setOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <h3 style={{ fontSize: "19px", fontWeight: 800 }}>
                スマホで読み取って開く
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn btn-outline"
                style={{ padding: "6px 10px" }}
                aria-label="閉じる"
              >
                <X size={18} />
              </button>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569" }}>
              カメラでスキャンして教材保管庫ページにアクセスできます。
            </p>
            <div className="qr-box">
              <img
                src="/images/share-qr.png"
                alt="教材保管庫の共有用QRコード"
                width={260}
                height={260}
              />
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <a
                href="/images/share-qr.png"
                download="classes-share-qr.png"
                className="btn btn-outline"
                style={{ flex: 1 }}
              >
                <Download size={16} />
                画像を保存
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
