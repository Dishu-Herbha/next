"use client";
import { useMemo } from "react";
import { usePathname } from "next/navigation";
import type { BreadcrumbItem } from "./types";

export default function useBreadcrumbs(
  labelMap?: Record<string, string>,
  showHome = true
): BreadcrumbItem[] {
  const pathname = usePathname() ?? "/";

  return useMemo(() => {
    const parts = pathname.split("/").filter(Boolean);
    const items: BreadcrumbItem[] = [];

    if (showHome) {
      items.push({
        href: "/",
        label: labelMap?.["/"] ?? "Home",
      });
    }

    let acc = "";
    parts.forEach((p, idx) => {
      acc += `/${p}`;
      const raw = p;
      const label = labelMap?.[raw] ?? prettify(raw);
      items.push({
        href: acc,
        label,
        current: idx === parts.length - 1,
      });
    });

    if (items.length > 0) {
      items[items.length - 1].current = true;
    }

    return items;
  }, [pathname, labelMap, showHome]);
}

function prettify(segment: string) {
  if (segment.startsWith("[") && segment.endsWith("]")) {
    const inner = segment.slice(1, -1).replace(/\.\.\./, "");
    return capitalize(inner.replace(/[-_]/g, " "));
  }
  return capitalize(segment.replace(/[-_]/g, " "));
}

function capitalize(s: string) {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}
