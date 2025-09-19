"use client";
import type { BreadcrumbsProps } from "./types";
import useBreadcrumbs from "./useBreadcrumbs";
import BreadcrumbItem from "./BreadcrumbItem";

export default function Breadcrumbs({
  items,
  labelMap,
  separator = ">",
  showHome = true,
  className = "",
  maxItems = 5,
}: BreadcrumbsProps) {
  const autoItems = useBreadcrumbs(labelMap, showHome);
  const crumbs = items && items.length > 0 ? items : autoItems;

  let displayed = crumbs;
  if (crumbs.length > maxItems) {
    const first = crumbs[0];
    const last = crumbs.slice(-(maxItems - 2));
    displayed = [first, { href: "#", label: "…", current: false }, ...last];
  }

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex items-center overflow-hidden">
        {displayed.map((c, idx) => {
          const isLast = idx === displayed.length - 1;
          return (
            <BreadcrumbItem
              key={c.href + String(idx)}
              item={{ ...c, current: isLast ? true : c.current }}
              separator={!isLast ? separator : undefined}
            />
          );
        })}
      </ol>
    </nav>
  );
}
