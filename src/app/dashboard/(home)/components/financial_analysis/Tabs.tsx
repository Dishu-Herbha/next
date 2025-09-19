// components/Tabs.tsx
import * as React from "react";

export type TabItem = { key: string; label: string };

type TabsProps = {
  items: TabItem[];
  value: string;
  onChange: (key: string) => void;
  className?: string;
};

function cn(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

/** Accessible, keyboard-navigable tabs (Left/Right arrows) */
export default function Tabs({ items, value, onChange, className }: TabsProps) {
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const idx = items.findIndex((t) => t.key === value);
    if (idx < 0) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % items.length;
      onChange(items[next].key);
      refs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + items.length) % items.length;
      onChange(items[prev].key);
      refs.current[prev]?.focus();
    }
  }

  return (
    <div
      role="tablist"
      aria-label="Financial analysis sections"
      onKeyDown={onKeyDown}
      className={cn("flex items-start gap-4", className)}
    >
      {items.map((t, i) => {
        const active = value === t.key;
        return (
          <button
            key={t.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            // ref={(el) => (refs.current[i] = el)}
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(t.key)}
            className={cn(
              "relative px-0 py-1 text-sm leading-tight focus:outline-none",
              "font-fira transition-colors",
              active
                ? "text-neutral-gray-950 font-medium"
                : "text-neutral-gray-400 font-normal"
            )}
          >
            {t.label}
            {/* underline */}
            <span
              aria-hidden
              className={cn(
                "absolute left-0 right-0 -bottom-0.5 h-0.5 bg-neutral-gray-950",
                active ? "opacity-100" : "opacity-0"
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
