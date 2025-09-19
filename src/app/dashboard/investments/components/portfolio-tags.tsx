// PortfolioTag.tsx
interface PortfolioTagProps {
  bg: string;
  label: string;
}

export default function PortfolioTag({ bg, label }: PortfolioTagProps) {
  return (
    <span
      className="px-3 py-1.5 justify-start text-black-80 text-xs font-medium font-fira leading-none rounded-sm"
      style={{ backgroundColor: bg }}
    >
      {label}
    </span>
  );
}
