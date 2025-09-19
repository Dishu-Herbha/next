export function calculatePhase(ageGroup: string): string {
  switch (ageGroup) {
    case "26 - 35":
      return "Building Phase";
    case "36 - 45":
      return "Growth Phase";
    case "46 - 55":
      return "Sustainability Phase";
    case "56 - 60":
      return "Pre-Retirement Phase";
    default:
      return "Building Phase"; // fallback
  }
}
