"use client";

import { useEffect, useState } from "react";
import { QrCode, X } from "lucide-react";
import QRCode from "qrcode";

interface QrShareButtonProps {
  label?: string;
  description?: string;
}

export function QrShareButton({
  label = "教室投影用QRコード",
  description = "カメラで読み取ると、このページをそのまま開いてプロンプトをワンタップコピーできます。",
}: QrShareButtonProps) {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");

  useEffect(() => {
    if (!open) return;
    const currentUrl = window.location.href;
    setUrl(currentUrl);
    QRCode.toDataURL(currentUrl, {
      width: 280,
      margin: 2,
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
    })
      .then((dataUrl) => setQrDataUrl(dataUrl))
      .catch(() => setQrDataUrl(""));
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn btn-white"
      >
        <QrCode size={18} />
        {label}
      </button>

      {open && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="共有用QRコード"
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
              {description}
            </p>
            <div className="qr-box">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="このページのQRコード"
                  width={240}
                  height={240}
                />
              ) : (
                <div style={{ padding: "40px", color: "#64748b" }}>
                  QRコードを生成中...
                </div>
              )}
            </div>
            <div className="qr-url">{url}</div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn btn-primary"
              style={{ width: "100%" }}
            >
              閉じる
            </button>
          </div>
        </div>
      )}
    </>
  );
}
