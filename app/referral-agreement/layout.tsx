import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Referral Agreement | Gildre",
  description: "Sign the Gildre Referral Partner Agreement.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
