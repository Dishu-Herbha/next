// app/layout.tsx
import { firaSans, inter, spiritsSoft } from "../fonts/fonts";
import { ReactQueryProvider } from "../providers/providers";
// import ErrorBoundary from "../components/ErrorBoundary";
import "./globals.css";
import type { Metadata } from "next";

// App metadata
export const metadata: Metadata = {
  title: {
    template: "%s | 1 Finance",
    default: "1 Finance - Personal Finance Dashboard",
  },
  description:
    "Comprehensive personal finance dashboard for managing your financial health, investments, insurance, and loans.",
  keywords: [
    "finance",
    "dashboard",
    "investments",
    "insurance",
    "loans",
    "financial planning",
  ],
  authors: [{ name: "1 Finance" }],
  creator: "1 Finance",
  publisher: "1 Finance",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  ),
  openGraph: {
    title: "1 Finance - Personal Finance Dashboard",
    description:
      "Manage your financial health with our comprehensive dashboard",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      {
        url: "/favicon/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    other: [
      {
        url: "/favicon/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/favicon/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
};

// Tell iOS Safari we handle the safe-area
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${firaSans.variable} h-full min-h-dvh`}>
      <body
        className={`${firaSans.variable} ${spiritsSoft.variable} ${inter.variable} min-h-dvh`}
      >
        {/* <ErrorBoundary> */}
        <ReactQueryProvider>{children}</ReactQueryProvider>
        {/* </ErrorBoundary> */}
      </body>
    </html>
  );
}
