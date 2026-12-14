import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentor Agreement | Gildre",
  description: "Sign the Gildre Mentor Code of Conduct.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
