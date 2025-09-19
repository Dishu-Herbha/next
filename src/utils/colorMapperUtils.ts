const baseLoanColors: Record<string, string> = {
  housing: "#7B6FB2", // darker lavender for base
  "housing top up": "#D67A5C", // darker coral for base
  auto: "#6BAE9B", // darker teal
  personal: "#D98A3D", // darker orange
  educational: "#FFC947", // darker yellow
  gold: "#B78E50", // darker gold
  property: "#5B9AC6", // darker blue
  "two wheeler": "#E66D85", // darker pink
  consumer: "#91B875", // darker green
  "credit card": "#B48FC0",
};

// Function to lighten/darken a hex color
function lightenColor(hex: string, percent: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, ((num >> 16) & 0xff) + percent);
  const g = Math.min(255, ((num >> 8) & 0xff) + percent);
  const b = Math.min(255, (num & 0xff) + percent);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

// Get color for a specific loan label
export function getColorForLoan(label: string): string {
  // Sort categories by length descending so longest match comes first
  const categories = Object.keys(baseLoanColors).sort(
    (a, b) => b.length - a.length
  );
  const category = categories.find((cat) =>
    label.toLowerCase().startsWith(cat.toLowerCase())
  );

  const baseColor = category ? baseLoanColors[category] : "#CCCCCC";

  // Detect sub-loan index at the end
  const match = label.match(/\d+$/);
  if (match) {
    const index = parseInt(match[0]);
    const lightenAmount = 15 * index; // lighter shade for sub-loans
    return lightenColor(baseColor, lightenAmount);
  }

  return baseColor; // base category color
}

const insuranceColorMap: Record<string, string> = {
  life: "#4E85B8",
  health: "#E8D299",
};

export function getColorForInsurance(label: string): string {
  return insuranceColorMap[label] || "#cccccc";
}

export function getColorForAsset(label: string): string {
  const normalized = label.trim().toLowerCase();

  if (normalized.includes("equity")) return "bg-blue-300";
  if (normalized.includes("debt")) return "bg-yellow-300";
  if (normalized.includes("real estate")) return "bg-green-300";
  if (normalized.includes("alternative")) return "bg-purple-500";
  if (
    normalized.includes("commodities") ||
    normalized.includes("passive income")
  )
    return "bg-red-400";

  return "bg-gray-300";
}
