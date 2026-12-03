import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy and cookies",
  description: "How greddys.com uses Google Analytics and cookies, what is collected, and how to change your choice.",
  path: "/privacy",
  keywords: ["Greddys Martinez privacy", "cookie policy", "Google Analytics consent"],
});

export default function PrivacyLayout({ children }: { children: ReactNode }) {
  return children;
}
