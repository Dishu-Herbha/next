export type TableColumn = {
  key: string;
  label: string;
  align?: "left" | "right" | "center";
  fontWeight?: number;
  fontColor?: string;
  fontFamily?: string;
};

export interface TableCellWithColor {
  label: string;
  color?: string;
  labelColor?: string;
}

export type TableValue = string | number | TableCellWithColor;

export interface TableRow {
  [key: string]: TableValue;
}

// this is for random color
export const fallbackColors = [
  "#4E85B8",
  "#F59E0B",
  "#10B981",
  "#EF4444",
  "#6366F1",
  "#D946EF",
  "#14B8A6",
];

export const getRandomColor = (): string => {
  const index = Math.floor(Math.random() * fallbackColors.length);
  return fallbackColors[index];
};
