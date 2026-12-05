import type { Metadata } from "next";
import ShopPage, { metadata as shopMetadata } from "../tienda/page";

export const metadata: Metadata = {
  ...shopMetadata,
  alternates: { canonical: "/products/" },
};

export default ShopPage;
