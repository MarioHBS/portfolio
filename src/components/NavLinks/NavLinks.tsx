"use client";

import { Link, usePathname } from "@/i18n/navigation";
import styles from "./NavLinks.module.css";

type Item = { href: string; label: string };

function withoutTrailingSlash(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/** Links da navegação principal; o da página atual leva `aria-current="page"`. */
export default function NavLinks({ items, label }: { items: Item[]; label: string }) {
  const pathname = withoutTrailingSlash(usePathname());

  return (
    <nav aria-label={label} className={styles.nav}>
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={styles.link}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
