"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { CoachPrompt } from "@/data/materials";

interface PromptCopyCardProps {
  item: CoachPrompt;
}

export function PromptCopyCard({ item }: PromptCopyCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(item.prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = item.prompt;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  }

  const buttonClass =
    item.accent === "teal" ? "btn btn-teal" : "btn btn-navy";

  return (
    <article id={`prompt-${item.id}`} className={`prompt-card ${item.accent}`}>
      <div className="prompt-card-header">
        <div>
          <span
            className={`badge ${
              item.accent === "teal" ? "badge-teal" : "badge-gray"
            }`}
          >
            {item.badge}
          </span>
          <h3 className="prompt-card-title">{item.title}</h3>
          <p className="prompt-card-sub">{item.tagline}</p>
          <div className="prompt-features">
            {item.features.map((feat) => (
              <span key={feat} className="feature-pill">
                ✔ {feat}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`${buttonClass} ${copied ? "btn-copied" : ""}`}
          aria-label={`${item.title}をコピー`}
        >
          {copied ? (
            <>
              <Check size={18} />
              コピーしました！
            </>
          ) : (
            <>
              <Copy size={18} />
              プロンプトをコピー
            </>
          )}
        </button>
      </div>

      <div className="prompt-card-body">
        <p className="prompt-rec">おすすめ：{item.recommendedFor}</p>
        <pre className="prompt-pre">{item.prompt}</pre>
        <div className="prompt-bottom-action">
          <button
            type="button"
            onClick={handleCopy}
            className={`${buttonClass} ${copied ? "btn-copied" : ""}`}
          >
            {copied ? (
              <>
                <Check size={17} />
                クリップボードにコピー済み
              </>
            ) : (
              <>
                <Copy size={17} />
                もう一度コピーする
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
