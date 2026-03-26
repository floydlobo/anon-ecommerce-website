import { StorefrontApp } from "../components/storefront";
import { products, siteConfig } from "../lib/store-data";

export default function HomePage() {
  return <StorefrontApp initialProducts={products} siteConfig={siteConfig} />;
}
