// src/fonts/fonts.ts

import { Fira_Sans, Inter } from "next/font/google";
import localFont from "next/font/local";

// Google Font
export const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-fira-sans",
  display: "swap",
});

export const inter = Inter({
  subsets: ['latin'], weight: ["400", "500", "700"],
  variable: "--font-inter",
  display: "swap",
});

// Local Font with Multiple Weights
export const spiritsSoft = localFont({
  src: [
    {
      path: "./Spirits-Soft-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./Spirits-Soft-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./Spirits-Soft-Medium.otf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-spirits-soft",
  display: "swap",
});
