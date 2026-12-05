import type { Metadata } from "next";

import { ProductsContent } from "@/components/products-content";

export const metadata: Metadata = {
  title: "The collection",
  description:
    "Storage, outdoor living, furniture, lighting and small appliances from Hudson Wilson Living.",
};

/**
 * 渲染产品目录页。
 *
 * @returns 产品目录页面。
 */
export default function ProductsPage(): React.JSX.Element {
  return <ProductsContent />;
}
