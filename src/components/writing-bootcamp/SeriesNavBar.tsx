import Link from "next/link";
import { Layers } from "lucide-react";
import { WRITING_SERIES_LINKS } from "./types";
import styles from "./WritingBootcampStudio.module.css";

export function SeriesNavBar({ activeId }: { activeId: "ep1" | "ep2" | "ep3" }) {
  return (
    <nav className={`print-hide ${styles.seriesNav}`} aria-label="英作文特訓シリーズ">
      <span className={styles.seriesNavLabel}>
        <Layers size={14} />
        英作文特訓シリーズ
      </span>
      <div className={styles.seriesNavLinks}>
        {WRITING_SERIES_LINKS.map((item) => {
          const isCurrent = item.id === activeId;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`${styles.seriesLink} ${
                isCurrent ? styles.seriesLinkActive : ""
              }`}
              aria-current={isCurrent ? "page" : undefined}
            >
              <span className={styles.seriesLinkNum}>{item.num}</span>
              <span>{item.title}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
