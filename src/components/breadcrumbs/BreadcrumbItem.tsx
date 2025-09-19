"use client";
import Link from "next/link";
import type { BreadcrumbItem as BC } from "./types";

export default function BreadcrumbItem({
  item,
  separator,
}: {
  item: BC;
  separator?: string;
}) {
  const content = <span className="truncate">{item.label}</span>;

  return (
    <li
      className="flex items-center text-sm leading-tight font-fira"
      aria-current={item.current ? "page" : undefined}
    >
      {item.current ? (
        <span className="text-neutral-gray-950 font-normal" aria-current="page">
          {content}
        </span>
      ) : (
        <Link href={item.href} className="text-neatural-gray-500 font-normal">
          {content}
        </Link>
      )}
      {separator ? <span className="mx-2">{separator}</span> : null}
    </li>
  );
}
