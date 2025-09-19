export type BreadcrumbItem = {
  href: string;
  label: string;
  current?: boolean;
};

export type BreadcrumbsProps = {
  items?: BreadcrumbItem[];
  labelMap?: Record<string, string>;
  separator?: string;
  showHome?: boolean;
  className?: string;
  maxItems?: number;
};
