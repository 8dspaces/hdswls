"use client";

import { ProductCatalog } from "@/components/product-catalog";
import { useLocale } from "@/components/locale-provider";
import { products } from "@/data/products";
import { productsCopy, siteConfig } from "@/data/site";
import { getAssetPath } from "@/lib/asset-path";
import { getLocalizedText } from "@/lib/locale";

const headerImage =
  products.find((product) => product.slug === "two-seater-sofa") ?? products[0];

/**
 * 渲染产品目录页面，包含页面标题、筛选与产品网格。
 *
 * @returns 产品目录页面内容。
 */
export function ProductsContent(): React.JSX.Element {
  const { locale } = useLocale();

  return (
    <>
      <header
        className="page-head"
        style={
          {
            "--page-image": `url(${getAssetPath(headerImage.images[0])})`,
          } as React.CSSProperties
        }
      >
        <div className="container page-head-grid">
          <h1>{getLocalizedText(productsCopy.title, locale)}</h1>
        </div>
      </header>

      <section className="catalog section" aria-label="Product catalogue">
        <div className="container">
          <ProductCatalog />
        </div>
      </section>

      <section className="close-band">
        <div className="container close-grid">
          <div>
            <h2>{getLocalizedText(productsCopy.closeTitle, locale)}</h2>
          </div>
          <a className="close-email" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>
      </section>
    </>
  );
}
