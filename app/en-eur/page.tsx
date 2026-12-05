import type { Metadata } from "next";
import PortfolioHome, { metadata as homeMetadata } from "../page";

export const metadata: Metadata = {
  ...homeMetadata,
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

// Some browser caches still navigate here from the former Fourthwall homepage.
export default function PreviousShopHome() {
  return (
    <>
      <PortfolioHome />
      <script dangerouslySetInnerHTML={{
        __html: "if (/^\\/en-eur\\/?$/.test(location.pathname)) { history.replaceState(history.state, '', '/' + location.search + location.hash); }",
      }} />
    </>
  );
}
