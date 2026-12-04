"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Search, Sparkles } from "lucide-react";
import type { MaterialCategory, MaterialItem } from "@/data/materials";

interface MaterialsCatalogProps {
  items: MaterialItem[];
}

const CATEGORIES: Array<"すべて" | MaterialCategory> = [
  "すべて",
  "英語・英文法",
  "AI活用・学習法",
  "共通テスト対策",
  "理科・物理",
  "数学・図形",
  "プリント・その他",
];

export function MaterialsCatalog({ items }: MaterialsCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "すべて" | MaterialCategory
  >("すべて");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat =
        selectedCategory === "すべて" || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.target.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [items, selectedCategory, query]);

  return (
    <section>
      <div className="filter-bar">
        <div className="category-pills" role="tablist" aria-label="教材カテゴリ">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`pill-btn ${selectedCategory === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="search-wrap">
          <Search size={16} className="search-icon" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="キーワードで教材を検索..."
            className="search-input"
            aria-label="教材を検索"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          style={{
            background: "#ffffff",
            border: "1.5px solid var(--border)",
            borderRadius: "16px",
            padding: "40px 20px",
            textAlign: "center",
            color: "var(--muted)",
          }}
        >
          該当する教材が見つかりませんでした。検索条件を変えてみてください。
        </div>
      ) : (
        <div className="materials-grid">
          {filtered.map((item) => {
            const cardBody = (
              <>
                <div>
                  <div className="card-meta">
                    {item.featured && (
                      <span className="badge badge-teal">
                        <Sparkles size={12} /> {item.featuredLabel ?? "講義配布"}
                      </span>
                    )}
                    <span className="badge badge-blue">{item.category}</span>
                    <span className="badge badge-gray">{item.target}</span>
                  </div>
                  <h2 className="card-title">{item.title}</h2>
                  <p className="card-desc">{item.subtitle}</p>
                  <div className="tag-row">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag-chip">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="card-footer">
                  <span>更新: {item.updatedAt}</span>
                  <span className="card-cta">
                    開く{" "}
                    {item.isExternalHtml ? (
                      <ExternalLink size={15} />
                    ) : (
                      <ArrowRight size={15} />
                    )}
                  </span>
                </div>
              </>
            );

            if (item.isExternalHtml) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`material-card ${item.featured ? "featured" : ""}`}
                >
                  {cardBody}
                </a>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`material-card ${item.featured ? "featured" : ""}`}
              >
                {cardBody}
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
