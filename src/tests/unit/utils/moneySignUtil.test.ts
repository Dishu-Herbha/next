import { MoneySignUtil } from "@/utils/moneySignUtil";
import { moneySignNames } from "@/lib/constants/moneySignConstants";
// import { MoneySignProps } from "@/types/MoneySign";

describe("MoneySignUtil", () => {
  describe("Valid money signs", () => {
    it("should return correct props for Enlightened Whale", () => {
      const result = MoneySignUtil(moneySignNames.enlightenedWhale);

      expect(result).toEqual({
        bgColor: "bg-blue-50",
        textColor: "text-blue-brand-700",
        imageUrl: "/money-sign/ms-whale.svg",
        moneySign: moneySignNames.enlightenedWhale,
      });
    });

    it("should return correct props for Far-sighted Eagle", () => {
      const result = MoneySignUtil(moneySignNames.farSightedEagle);

      expect(result).toEqual({
        bgColor: "bg-purple-50",
        textColor: "text-purple-700",
        imageUrl: "/money-sign/ms-eagle.svg",
        moneySign: moneySignNames.farSightedEagle,
      });
    });

    it("should return correct props for Opportunistic Lion", () => {
      const result = MoneySignUtil(moneySignNames.opportunisticLion);

      expect(result).toEqual({
        bgColor: "bg-ochre-50",
        textColor: "text-ochre-700",
        imageUrl: "/money-sign/ms-lion.svg",
        moneySign: moneySignNames.opportunisticLion,
      });
    });

    it("should return correct props for Persistent Horse", () => {
      const result = MoneySignUtil(moneySignNames.persistentHorse);

      expect(result).toEqual({
        bgColor: "bg-green-50",
        textColor: "text-green-700",
        imageUrl: "/money-sign/ms-horse.svg",
        moneySign: moneySignNames.persistentHorse,
      });
    });

    it("should return correct props for Stealthy Shark", () => {
      const result = MoneySignUtil(moneySignNames.stealthyShark);

      expect(result).toEqual({
        bgColor: "bg-violet-50",
        textColor: "text-purple-700",
        imageUrl: "/money-sign/ms-shark.svg",
        moneySign: moneySignNames.stealthyShark,
      });
    });

    it("should return correct props for Tactical Tiger", () => {
      const result = MoneySignUtil(moneySignNames.tacticalTiger);

      expect(result).toEqual({
        bgColor: "bg-ochre-50",
        textColor: "text-ochre-700",
        imageUrl: "/money-sign/ms-tiger.svg",
        moneySign: moneySignNames.tacticalTiger,
      });
    });

    it("should return correct props for Vigilant Turtle", () => {
      const result = MoneySignUtil(moneySignNames.vigilantTurtle);

      expect(result).toEqual({
        bgColor: "bg-blue-50",
        textColor: "text-blue-700",
        imageUrl: "/money-sign/ms-turtle.svg",
        moneySign: moneySignNames.vigilantTurtle,
      });
    });

    it("should return correct props for Virtuous Elephant", () => {
      const result = MoneySignUtil(moneySignNames.virtuousElephant);

      expect(result).toEqual({
        bgColor: "bg-green-50",
        textColor: "text-green-700",
        imageUrl: "/money-sign/ms-elephant.svg",
        moneySign: moneySignNames.virtuousElephant,
      });
    });
  });

  describe("All money signs", () => {
    it("should handle all defined money signs without errors", () => {
      Object.values(moneySignNames).forEach((moneySign) => {
        expect(() => MoneySignUtil(moneySign)).not.toThrow();

        const result = MoneySignUtil(moneySign);
        expect(result).toHaveProperty("bgColor");
        expect(result).toHaveProperty("textColor");
        expect(result).toHaveProperty("imageUrl");
        expect(result).toHaveProperty("moneySign");
        expect(result.moneySign).toBe(moneySign);
      });
    });

    it("should return valid CSS classes for all money signs", () => {
      Object.values(moneySignNames).forEach((moneySign) => {
        const result = MoneySignUtil(moneySign);

        // Check background color format
        expect(result.bgColor).toMatch(/^bg-\w+-\d+$/);

        // Check text color format
        expect(result.textColor).toMatch(/^text-\w+(-\w+)*-\d+$/);

        // Check image URL format
        expect(result.imageUrl).toMatch(/^\/money-sign\/ms-\w+\.svg$/);
      });
    });

    it("should return unique image URLs for each money sign", () => {
      const imageUrls = Object.values(moneySignNames).map(
        (moneySign) => MoneySignUtil(moneySign).imageUrl
      );

      const uniqueUrls = new Set(imageUrls);
      expect(uniqueUrls.size).toBe(imageUrls.length);
    });
  });

  describe("Error handling", () => {
    it("should throw error for unknown money sign", () => {
      expect(() => MoneySignUtil("Unknown Animal")).toThrow(
        "Unknown money sign: Unknown Animal"
      );
    });

    it("should throw error for empty string", () => {
      expect(() => MoneySignUtil("")).toThrow("Unknown money sign: ");
    });

    it("should throw error for null/undefined input", () => {
      expect(() => MoneySignUtil(null as any)).toThrow();
      expect(() => MoneySignUtil(undefined as any)).toThrow();
    });

    it("should throw error for case-sensitive mismatch", () => {
      expect(() => MoneySignUtil("far-sighted eagle")).toThrow();
      expect(() => MoneySignUtil("FAR-SIGHTED EAGLE")).toThrow();
    });
  });

  describe("Return type validation", () => {
    it("should return object with correct MoneySignProps structure", () => {
      const result = MoneySignUtil(moneySignNames.enlightenedWhale);

      expect(typeof result).toBe("object");
      expect(typeof result.bgColor).toBe("string");
      expect(typeof result.textColor).toBe("string");
      expect(typeof result.imageUrl).toBe("string");
      expect(typeof result.moneySign).toBe("string");
    });

    it("should not return additional properties", () => {
      const result = MoneySignUtil(moneySignNames.enlightenedWhale);
      const expectedKeys = ["bgColor", "textColor", "imageUrl", "moneySign"];

      expect(Object.keys(result).sort()).toEqual(expectedKeys.sort());
    });
  });
});
