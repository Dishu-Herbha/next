import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description:
    "Sign in to your 1 Finance account to access your personal finance dashboard.",
  keywords: ["login", "sign in", "authentication", "finance", "dashboard"],
  openGraph: {
    title: "Login | 1 Finance",
    description:
      "Sign in to your 1 Finance account to access your personal finance dashboard.",
  },
};

export default function AuthenticationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
