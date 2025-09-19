import { moneySignNames } from "@/lib/constants/moneySignConstants";
import { MoneySignProps } from "@/types/MoneySign";

export function MoneySignUtil(moneySign: string): MoneySignProps {
  switch (moneySign) {
    case moneySignNames.enlightenedWhale:
      return {
        bgColor: "bg-blue-50",
        sidebarTextColor: "text-blue-300",
        textColor: "text-blue-brand-700",
        imageUrl: "/money-sign/ms-whale.svg",
        moneySign: moneySignNames.enlightenedWhale,
        sidebarImage: "/money-sign/ms-whale-white.svg",
      };
    case moneySignNames.farSightedEagle:
      return {
        bgColor: "bg-purple-50",
        sidebarTextColor: "text-purple-300",
        textColor: "text-purple-700",
        imageUrl: "/money-sign/ms-eagle.svg",
        moneySign: moneySignNames.farSightedEagle,
        sidebarImage: "/money-sign/ms-eagle-white.svg",
      };
    case moneySignNames.opportunisticLion:
      return {
        bgColor: "bg-ochre-50",
        sidebarTextColor: "text-ochre-300",
        textColor: "text-ochre-700",
        imageUrl: "/money-sign/ms-lion.svg",
        moneySign: moneySignNames.opportunisticLion,
        sidebarImage: "/money-sign/ms-lion-white.svg",
      };
    case moneySignNames.persistentHorse:
      return {
        bgColor: "bg-green-50",
        sidebarTextColor: "text-green-300",
        textColor: "text-green-700",
        imageUrl: "/money-sign/ms-horse.svg",
        moneySign: moneySignNames.persistentHorse,
        sidebarImage: "/money-sign/ms-horse-white.svg",
      };
    case moneySignNames.stealthyShark:
      return {
        bgColor: "bg-violet-50",
        sidebarTextColor: "text-violet-300",
        textColor: "text-purple-700",
        imageUrl: "/money-sign/ms-shark.svg",
        moneySign: moneySignNames.stealthyShark,
        sidebarImage: "/money-sign/ms-shark-white.svg",
      };
    case moneySignNames.tacticalTiger:
      return {
        bgColor: "bg-ochre-50",
        sidebarTextColor: "text-ochre-300",
        textColor: "text-ochre-700",
        imageUrl: "/money-sign/ms-tiger.svg",
        moneySign: moneySignNames.tacticalTiger,
        sidebarImage: "/money-sign/ms-tiger-white.svg",
      };
    case moneySignNames.vigilantTurtle:
      return {
        bgColor: "bg-blue-50",
        sidebarTextColor: "text-blue-300",
        textColor: "text-blue-700",
        imageUrl: "/money-sign/ms-turtle.svg",
        moneySign: moneySignNames.vigilantTurtle,
        sidebarImage: "/money-sign/ms-turtle-white.svg",
      };
    case moneySignNames.virtuousElephant:
      return {
        bgColor: "bg-green-50",
        sidebarTextColor: "text-green-300",
        textColor: "text-green-700",
        imageUrl: "/money-sign/ms-elephant.svg",
        moneySign: moneySignNames.virtuousElephant,
        sidebarImage: "/money-sign/ms-elephant-white.svg",
      };
    default:
      throw new Error(`Unknown money sign: ${moneySign}`);
  }
}
