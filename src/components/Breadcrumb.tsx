import Link from "next/link";
import { Fragment } from "react";

/** "Home  /  Rooms & Suites" — Caption, secondary grey, two spaces around the slash. */
export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="t-caption whitespace-pre text-text-secondary">
      {items.map((it, i) => (
        <Fragment key={it.label}>
          {i > 0 && "  /  "}
          {it.href ? (
            <Link href={it.href} className="hover:text-text">
              {it.label}
            </Link>
          ) : (
            <span aria-current="page">{it.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
